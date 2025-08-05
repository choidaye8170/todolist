import React, { useState } from "react";
import styled from "styled-components";
import Button from "./ui/Button";
import TextInput from "./ui/TextInput";
import axios from "axios";

const Wrapper = styled.div`
  padding: 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: flex-end;
  height: 285px;
`;

const BASE_URL = import.meta.env.VITE_API_BASE_URL;


function ToDoWrite({ userId }) {
  const [content, setContent] = useState("");

  const handleAdd = async () => {
    if (!userId) {
      alert("사용자 ID가 없습니다.");
      return;
    }

    try {
      const res = await axios.post(`${BASE_URL}api/todos/${userId}/`, {
        date: new Date().toISOString(),
        content: content,
      });
      setContent("");
      // 새 투두를 ToDoList에서 다시 fetch하기 위해 이벤트를 트리거
      window.dispatchEvent(
        new CustomEvent("todoAdded", { detail: res.data })
      );
    } catch (error) {
      alert("투두 추가 실패");
      console.error(error);
    }
  };

  return (
    <Wrapper>
      <TextInput
        width={690}
        height={160}
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="할 일을 추가해보세요"
      />
      <Button
        title="추가하기"
        onClick={handleAdd}
        color="#FFF2F3"
        borderColor="#D87882"
        backgroundColor="#D87882"
      />
    </Wrapper>
  );
}

export default ToDoWrite;
