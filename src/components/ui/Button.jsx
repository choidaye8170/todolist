import React from "react";
import styled from "styled-components";

const StyledButton=styled.button`
    padding: 8px 16px;
    font-size: 16px;
    height: 30px;
    border-width: 2px;
    border-radius: 13px;
    cursor: pointer;

    display: flex;
    align-items: center;
    justify-content: center;

    
    color: ${({ $color }) => $color || "inherit"};
    border-color: ${({ $borderColor }) => $borderColor || "transparent"};
    background-color: ${({ $backgroundColor }) => $backgroundColor || "transparent"};

    
`

function Button(props){
    const { title , onClick , color, borderColor, backgroundColor }=props;
    return <StyledButton onClick={onClick} $color={color} $borderColor={borderColor} $backgroundColor={backgroundColor}>{title || "button"}</StyledButton>;
}

export default Button;