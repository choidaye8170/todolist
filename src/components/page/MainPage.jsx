import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import Calendar from "../../Calendar";
import ToDoList from "../ToDoList";
import ToDoWrite from "../ToDoWrite";
import styled from "styled-components";

const Wrapper = styled.div`
  padding: 40px;
  max-width: 1200px;
  width: 100%;
  margin: 0 auto;

  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 35px;
`;

const Containers = styled.div`
  width: 100%;
  display: flex;
  flex-direction: row;
  gap: 35px;
`;

const Container1 = styled.div`
  flex: 1;
  padding: 20px;
  min-height: 280px;
  background-color: #ffe1e4;
  border: 2px solid #5c3030;
  border-radius: 13px;
`;

const Container2 = styled.div`
  padding: 20px;
  min-height: 280px;
  background-color: #ffe1e4;
  border: 2px solid #5c3030;
  border-radius: 13px;
`;

const BottomRow = styled.div`
  width: 100%;
`;

const Container3 = styled.div`
  flex: 1;
  padding: 20px;
  min-height: 320px;
  background-color: #ffe1e4;
  border: 2px solid #5c3030;
  border-radius: 13px;
`;

function MainPage() {
  const location = useLocation();
  const userId = location.state?.userId; // 로그인 시 전달된 userId

  // 선택된 날짜 상태
  const [selectedDate, setSelectedDate] = useState(null);

  return (
    <Wrapper>
      <Containers>
        <Container1>
          <Calendar onDateSelect={setSelectedDate} />
        </Container1>
        <Container2>
          <ToDoWrite userId={userId} />
        </Container2>
      </Containers>

      <BottomRow>
        <Container3>
          <ToDoList userId={userId} selectedDate={selectedDate} />
        </Container3>
      </BottomRow>
    </Wrapper>
  );
}

export default MainPage;
