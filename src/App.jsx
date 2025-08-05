import React from "react";
import { Outlet } from "react-router-dom";
import styled from "styled-components";

const Wrapper=styled.div`
    padding: 0;
    margin: 0;
    height: 100%;
    width: 100%;
    background-color: #D87882;
    min-height: 100vh;
  box-sizing: border-box;
`

function App(){
    return(
        <Wrapper>
        <Outlet/>
        </Wrapper>
    )
}

export default App;