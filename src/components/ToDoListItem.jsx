import React, { useState } from "react";
import styled from "styled-components";
import Button from "./ui/Button";
import axios from "axios";

const Wrapper = styled.div`
  padding: 12px;
  border-bottom: 1px solid #c07a7e;
  &:last-child {
    border-bottom: none;
  }
`;

const Row = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Container1 = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const Checkbox = styled.input.attrs({ type: "checkbox" })`
  appearance: none;
  width: 20px;
  height: 20px;
  border: 2px solid #5c3030;
  border-radius: 4px;
  cursor: pointer;

  &:checked {
    border: none;
    background: transparent;
    position: relative;
  }

  &:checked::after {
    content: "✓";
    color: #5c3030;
    font-size: 18px;
    position: absolute;
    left: 2px;
    top: -2px;
  }
`;

const ContentText = styled.div`
  opacity: ${(props) => (props.checked ? 0.5 : 1)};
  font-size: 16px;
  color: #5c3030;
`;

const RightColumn = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
`;

const EmojiInput = styled.input`
  padding: 2px 8px;
  border: 2px solid #d47d89;
  border-radius: 8px;
  background: #ffe9eb;
  color: #d47d89;
  font-size: 1rem;
  min-width: 60px;
  text-align: center;
  cursor: text;
  transition: all 0.2s ease;
`;

const EmojiDisplay = styled.div`
  padding: 2px 8px;
  border-radius: 8px;
  background: ${(props) => (props.$filled ? "#ffe1e4" : "transparent")};
  color: ${(props) => (props.$filled ? "#d47d89" : "#a56e73")};
  opacity: ${(props) => (props.$filled ? 1 : 0.7)};
  cursor: pointer;
  font-size: 1rem;
  font-weight: ${(props) => (props.$filled ? 600 : 400)};
  transition: all 0.2s ease;

  &:hover {
    background: #ffd7da;
    opacity: 1;
  }
`;

const ButtonWrapper = styled.div`
  display: flex;
  gap: 8px;
`;

function ToDoListItem({ todo, userId, onCheckboxChange, onUpdated, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [emojiInput, setEmojiInput] = useState(todo.emoji || "");
  const [date, setDate] = useState(todo.date || "");
  const [content, setContent] = useState(todo.content || "");
  const BASE_URL = import.meta.env.VITE_API_BASE_URL;

  const submitEmoji = async () => {
    try {
      const res = await axios.patch(
        `${BASE_URL}api/todos/${userId}/${todo.todo_id}/reviews/`,
        { emoji: emojiInput }
      );
      setEmojiInput(res.data.emoji);
      setEditing(false);
      if (onUpdated) onUpdated();
    } catch (err) {
      alert("이모지를 등록하는 중 문제가 발생했습니다.");
      console.error(err);
    }
  };

  const ModifyButton = async () => {
    try {
      await axios.patch(`${BASE_URL}api/todos/${userId}/${todo.todo_id}/`, {
        date,
        content,
      });
      if (onUpdated) onUpdated();
      alert("수정이 완료되었습니다!");
    } catch (err) {
      if (err.response && err.response.status === 404) {
        if (err.response.data.detail === "유저를 찾을 수 없습니다.") {
          alert("존재하지 않는 유저입니다.");
        } else if (err.response.data.detail === "To Do를 찾을 수 없습니다.") {
          alert("존재하지 않는 To Do입니다.");
        }
      } else {
        alert("수정에 실패했습니다.");
      }
      console.error(err);
    }
  };

  return (
    <Wrapper>
      <Row>
        <Container1>
          <Checkbox
            checked={todo.is_checked}
            onChange={() => onCheckboxChange(todo.todo_id, todo.is_checked)}
          />
          <ContentText checked={todo.is_checked}>{todo.content}</ContentText>
        </Container1>

        <RightColumn>
          {editing ? (
            <EmojiInput
              value={emojiInput}
              onChange={(e) => setEmojiInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && submitEmoji()}
              onBlur={submitEmoji}
              autoFocus
              placeholder="입력"
              maxLength={2}
            />
          ) : (
            <EmojiDisplay $filled={!!emojiInput} onClick={() => setEditing(true)}>
              {emojiInput || "투두 리뷰 😊"}
            </EmojiDisplay>
          )}

          <ButtonWrapper>
            <Button
              title="수정"
              onClick={ModifyButton}
              color="#5C3030"
              borderColor="#5C3030"
              backgroundColor="#FFF2F3"
            />
            <Button
              title="삭제"
              onClick={() => onDelete(todo.todo_id)}
              color="#FFF2F3"
              borderColor="#5C3030"
              backgroundColor="#5C3030"
            />
          </ButtonWrapper>
        </RightColumn>
      </Row>
    </Wrapper>
  );
}

export default ToDoListItem;
