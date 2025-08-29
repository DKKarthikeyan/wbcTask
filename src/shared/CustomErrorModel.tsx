import React, { useState } from "react";
import "../styles/sharedStyle.css";

interface ErrorBoxProps {
  messages: any[];
  onClose: boolean;
}

const CustomErrorModel: React.FC<ErrorBoxProps> = ({ messages, onClose }) => {
  const [closeError,setCloseError]=useState(onClose)
  return (
    <div className={`error-overlay flex ${closeError? "hidden":""} `}>
      <div className="error-box ">
        <span className="error-close" onClick={()=>setCloseError(true)}>
          &times;
        </span>
        <ul className="flex-center">
          {messages.map((message: string, index) => {
            return <li key={index}>{message}</li>;
          })}
        </ul>
      </div>
    </div>
  );
};

export default CustomErrorModel;
