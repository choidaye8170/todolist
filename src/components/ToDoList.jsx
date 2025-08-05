import React, { useEffect, useState } from "react";
import styled from "styled-components";
import ToDoListItem from "./ToDoListItem";
import axios from "axios";

const Wrapper = styled.div`
  background: none;
  border: none;
  max-height: 320px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const BASE_URL = import.meta.env.VITE_API_BASE_URL;

function ToDoList({ userId, selectedDate }) {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function fetchTodos() {
    if (!userId) {
      setError("사용자 ID가 없습니다.");
      return;
    }
    setLoading(true);
    setError(null);

    const date = selectedDate || new Date();
    const month = date.getMonth() + 1;
    const day = date.getDate();

    try {
      const response = await axios.get(
        `${BASE_URL}api/todos/${userId}?month=${month}&day=${day}`
      );
      setTodos(response.data);
    } catch (err) {
      setError("투두 리스트를 불러오는 중 오류가 발생했습니다.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  const handleCheckboxChange = async (todoId, currentChecked) => {
    try {
      await axios.patch(`${BASE_URL}api/todos/${userId}/${todoId}/check/`, {
        is_checked: !currentChecked,
      });
      fetchTodos();
    } catch (err) {
      if (err.response && err.response.status === 404) {
        if (err.response.data.detail === "유저를 찾을 수 없습니다.") {
          alert("존재하지 않는 유저입니다.");
        } else if (err.response.data.detail === "To Do를 찾을 수 없습니다.") {
          alert("존재하지 않는 To Do입니다.");
        }
      } else {
        alert("체크 상태 수정 중 문제가 발생했습니다.");
      }
      console.error(err);
    }
  };

  const handleDelete = async (todoId) => {
    try {
      await axios.delete(`${BASE_URL}api/todos/${userId}/${todoId}/`);
      alert("삭제가 완료되었습니다!");
      fetchTodos();
    } catch (err) {
      if (err.response && err.response.status === 404) {
        if (err.response.data.detail === "유저를 찾을 수 없습니다.") {
          alert("존재하지 않는 유저입니다.");
        } else if (err.response.data.detail === "To Do를 찾을 수 없습니다.") {
          alert("존재하지 않는 To Do입니다.");
        }
      } else {
        alert("삭제 중 문제가 발생했습니다.");
      }
      console.error(err);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, [userId, selectedDate]);

  if (!userId) return <div>사용자 ID가 없습니다.</div>;
  if (loading) return <div>로딩 중...</div>;
  if (error) return <div>{error}</div>;
  if (todos.length === 0) return <div>등록된 투두가 없습니다.</div>;

  return (
    <Wrapper>
      {todos.map((todo) => (
        <ToDoListItem
          key={todo.todo_id}
          todo={todo}
          userId={userId}
          onCheckboxChange={handleCheckboxChange}
          onUpdated={fetchTodos}
          onDelete={handleDelete}
        />
      ))}
    </Wrapper>
  );
}

export default ToDoList;
