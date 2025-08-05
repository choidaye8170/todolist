import React from "react";
import styled from "styled-components";

const StyledTextarea = styled.textarea`
    ${(props)=> props.height && `height: ${props.height}px;`}
    ${(props)=> props.width && `width: ${props.width}px;`}
    padding: 16px;
    font-size: 16px;
    line-height: 10px;
    border: 2px solid #D87882;
    border-radius: 13px;
    &::placeholder{
        color: #d4979d
    }

   `;

function TextInput(props){
    const{ width,height, value, onChange, placeholder} = props;
    return <StyledTextarea width={width} height={height} value={value} onChange={onChange} placeholder={placeholder}/>;
}

export default TextInput;