import React, { useState } from "react";
import styled from "styled-components";

const CalendarWrapper = styled.div`
  width: 100%;
  padding: 1rem;
  background-color: #ffe1e4;
  border-radius: 13px;
  border: 2px solid #5c3030;
  box-sizing: border-box;

  header {
    display: flex;
    justify-content: center;
    align-items: center;
    margin-bottom: 1rem;
  }

  .month-header {
    display: flex;
    align-items: center;
    gap: 1rem;
    font-size: 1.4rem;
    font-weight: 700;
    color: #5c3030;
  }

  button {
    all: unset;
    cursor: pointer;
    font-size: 1.6rem;
    padding: 0 10px;
    color: #5c3030;
    border-radius: 6px;
    user-select: none;
    transition: background-color 0.2s ease;

    &:hover {
      background-color: #d47d89;
      color: white;
    }
  }

  .weekdays {
    display: grid;
    grid-template-columns: repeat(7, 1fr);
    text-align: center;
    font-weight: 700;
    color: #5c3030;
    border-bottom: 1px solid #5c3030;
    padding-bottom: 0.5rem;
    margin-bottom: 0.5rem;
  }

  .dates-grid {
    display: grid;
    grid-template-columns: repeat(7, 1fr);
    gap: 6px;
  }

  .dates-grid div {
    height: 40px;
    display: flex;
    justify-content: center;
    align-items: center;
    border-radius: 10px;
    user-select: none;
    font-weight: 500;
    color: #5c3030;
    background-color: transparent;
    transition: background-color 0.3s ease, color 0.3s ease;
    cursor: pointer;
  }

  .dates-grid .prev,
  .dates-grid .next {
    color: #b5b5b5;
  }

  .dates-grid .today {
    background-color: #f9a5aa;
    color: white;
    font-weight: 700;
  }
  .dates-grid .today:hover {
    background-color: #d47d89;
  }

  .dates-grid .selected {
    background-color: #d47d89;
    color: white;
    font-weight: 700;
  }
`;

function Calendar({ onDateSelect }) {
  const [dateObj, setDateObj] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(null);

  const currentYear = dateObj.getFullYear();
  const currentMonth = dateObj.getMonth();

  const goPrev = () => {
    setSelectedDate(null);
    setDateObj(new Date(currentYear, currentMonth - 1, 1));
  };
  const goNext = () => {
    setSelectedDate(null);
    setDateObj(new Date(currentYear, currentMonth + 1, 1));
  };

  const today = new Date();
  const todayYear = today.getFullYear();
  const todayMonth = today.getMonth();
  const todayDate = today.getDate();

  const dates = [];
  const firstDay = new Date(currentYear, currentMonth, 1);
  const lastDay = new Date(currentYear, currentMonth + 1, 0);
  const prevLastDay = new Date(currentYear, currentMonth, 0).getDate();

  const startWeekDay = firstDay.getDay();
  const lastDate = lastDay.getDate();
  const endWeekDay = lastDay.getDay();

  for (let i = startWeekDay - 1; i >= 0; i--) {
    dates.push({ day: prevLastDay - i, type: "prev", year: null, month: null });
  }

  for (let i = 1; i <= lastDate; i++) {
    const isToday =
      currentYear === todayYear &&
      currentMonth === todayMonth &&
      i === todayDate;

    dates.push({
      day: i,
      type: isToday ? "today" : "current",
      year: currentYear,
      month: currentMonth,
    });
  }

  for (let i = 1; i < 7 - endWeekDay; i++) {
    dates.push({ day: i, type: "next", year: null, month: null });
  }

  const handleDateClick = (date) => {
    if (!date.year || !date.month) return;
    const selected = new Date(date.year, date.month, date.day);
    setSelectedDate(selected);
    if (onDateSelect) onDateSelect(selected);
  };

  return (
    <CalendarWrapper>
      <header>
        <div className="month-header">
          <button onClick={goPrev} aria-label="이전 달 이동">
            ‹
          </button>
          <span>
            {currentYear}.{currentMonth + 1}
          </span>
          <button onClick={goNext} aria-label="다음 달 이동">
            ›
          </button>
        </div>
      </header>
      <section className="weekdays">
        <div>SUN</div>
        <div>MON</div>
        <div>TUE</div>
        <div>WED</div>
        <div>THU</div>
        <div>FRI</div>
        <div>SAT</div>
      </section>
      <section className="dates-grid">
        {dates.map((d, index) => {
          const isSelected =
            selectedDate &&
            d.year === selectedDate.getFullYear() &&
            d.month === selectedDate.getMonth() &&
            d.day === selectedDate.getDate();

          const classNames = [d.type];
          if (isSelected) classNames.push("selected");

          return (
            <div
              key={index}
              className={classNames.join(" ")}
              onClick={() => handleDateClick(d)}
            >
              {d.day}
            </div>
          );
        })}
      </section>
    </CalendarWrapper>
  );
}

export default Calendar;
