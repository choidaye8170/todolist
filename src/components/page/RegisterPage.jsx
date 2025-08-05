import React, { useState } from "react";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";
import Button from "../ui/Button";
import TextInput from "../ui/TextInput";
import axios from "axios";

const Wrapper = styled.div`
  height: 100vh;
  background-color: #D87882;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 40px;

  h1 {
    font-size: 48px;
    font-weight: normal;
    color: #3D2C2C;
    margin: 0px;
  }

  h3 {
    font-size: 16px;
    color: #3D2C2C;
    margin-top: 0px;
    margin-bottom: 20px;
  }
`;

const Container1 = styled.div`
  height: 350px;
  padding: 32px;
  width: 100%;
  max-width: 500px;
  background-color: #FAEDEE;
  border: 2px solid #5C3030;
  border-radius: 13px;

  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  gap: 24px;
`;

const InputRow = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  height: 70px;
  width: 500px;

  p {
    font-size: 14px;
    color: #9A5E63;
    margin: 0;
  }
`;

const InputRows = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const ButtonWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;

  button {
    width: 500px;
    border-radius: 13px;
    padding: 10px 0;
    font-size: 16px;
  }
`;

const BASE_URL = import.meta.env.VITE_API_BASE_URL;


function RegisterPage() {
  const navigate = useNavigate();
  const [id, setId] = useState("");
  const [password, setPassword] = useState("");

  const RegisterClick = async () => {
  if (!id || !password) {
    alert("아이디와 비밀번호를 모두 입력해주세요.");
    return;
  }

  try {
    const response = await axios.post(`${BASE_URL}api/users/register/`, {
      username: id,
      password: password,
    });
    console.log(response);
    alert("회원가입 성공! 로그인 페이지로 이동합니다.");
    navigate("/");
  } catch (error) {
    if (error.response) {
      const data = error.response.data;
      // detail 메시지가 없으면 username 또는 password 에러 메시지 처리
      if (data.detail) {
        alert(`회원가입 실패: ${data.detail}`);
      } else if (data.username) {
        alert(`회원가입 실패: ${data.username.join(", ")}`);
      } else if (data.password) {
        alert(`회원가입 실패: ${data.password.join(", ")}`);
      } else {
        alert("회원가입 실패: 알 수 없는 오류가 발생했습니다.");
      }
    } else {
      alert("서버와 통신 중 문제가 발생했습니다.");
    }
    console.log(error);
  }
};

  return (
    <Wrapper>
      <h1>PLANNER</h1>
      <h3>나만의 일정 관리 서비스</h3>
      <Container1>
        <InputRows>
          <InputRow>
            <p>아이디</p>
            <TextInput
              height={42}
              value={id}
              onChange={(e) => setId(e.target.value)}
              placeholder="아이디를 입력하세요"
            />
          </InputRow>
          <InputRow>
            <p>비밀번호</p>
            <TextInput
              height={42}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="비밀번호를 입력하세요"
              type="password"
            />
          </InputRow>
        </InputRows>
        <ButtonWrapper>
          <Button
            title="회원가입"
            onClick={RegisterClick}
            color="#FFF2F3"
            borderColor="#D87882"
            backgroundColor="#D87882"
          />
          <Button
            title="로그인 페이지로 돌아가기"
            onClick={() => navigate("/")}
            color="#D87882"
            borderColor="#D87882"
            backgroundColor="#FFD2D7"
          />
        </ButtonWrapper>
      </Container1>
    </Wrapper>
  );
}

export default RegisterPage;
