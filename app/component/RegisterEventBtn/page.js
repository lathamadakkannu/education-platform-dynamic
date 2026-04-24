"use client";
import React, { useState } from "react";
import axios from "axios";
import { useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import { TbCalendarEvent } from 'react-icons/tb';


const RegisterEventBtn = ({ courseId }) => {
    console.log(courseId);
    
  const router = useRouter();
  const isAuthenticated = useSelector((state) => state.auth?.isAuthenticated);

  const handleRegisterEventBtn = async () => {
    if (isAuthenticated === false) {
      router.push("/component/SignIn");
    } else {
      router.push("/page/EventRegister");
    }
  };

  return (
    <>
      <button
        onClick={handleRegisterEventBtn}
        style={{
          padding: "10px",
          display: "flex",
          alignItems: "center",
          gap: "0.5rem",
          backgroundColor: "#5751e1",
          color: "#fff",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        <TbCalendarEvent />
        Register Event
      </button>
    </>
  );
};

export default RegisterEventBtn;
