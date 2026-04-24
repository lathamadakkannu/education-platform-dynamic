"use client";
import React, { useState } from "react";
import { useDispatch } from "react-redux";
import "./SignIn.scss";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import Link from "next/link";
import { useRouter } from "next/navigation"; // Import useRouter
import { clearAuthState, setAuthState } from "@/app/redux/slice/authSlice";
import axios from "axios";

const SignIn = () => {
  const [password, setPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [loadingComman, setLoadingComman] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [identifierError, setIdentifierError] = useState("");
  const [identifier, setIdentifier] = useState("");
  const dispatch = useDispatch();
  const router = useRouter();


  const validateEmail = (email) => {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(email);
  };

  const validatePhoneNumber = (mobileNumber) => {
    const phonePattern = /^\d{10}$/;
    return phonePattern.test(mobileNumber);
  };

  const validateForm = () => {
    let isValid = true;
    setIdentifierError("");
    setPasswordError("");

    if (identifier.trim() === "") {
      setIdentifierError("Email or phone number is required.");
      isValid = false;
    } else if (validateEmail(identifier)) {
    } else if (validatePhoneNumber(identifier)) {
    } else {
      setIdentifierError("Please enter a valid email");
      isValid = false;
    }

    if (password.trim() === "") {
      setPasswordError("Password is required.");
      isValid = false;
    }

    return isValid;
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    // setLoadingComman(true);
    setLoginError("");

    try {
      const response = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/api/login-api/login`,
        {
          emailId: identifier,
          password,
        }
      );   
      const userData = await response.data;
      console.log(userData);
      
      // Check if roleID is 3
      if (userData.roleId === 3) {
        dispatch(setAuthState({ user: userData }));
        router.push("/");
      } 
      else {
        setLoginError("Access denied");
      }
      
    } catch (error) {
      console.error("Login error:", error);
      setLoginError("Invalid Email or password. Please try again.");
      dispatch(clearAuthState());
    } finally {
      // setLoadingComman(false);
    }
  };

  return (
    <div className="signinContainer">
      <div className="signinForm">
        <h3>Welcome</h3>
        <form onSubmit={handleLogin} >
          <div className="signinInputs">
          <label>Email or Phone:</label>
          <input
              type="text"
              value={identifier}
              className={identifierError ? "input-error" : ""}
              onChange={(e) => {
                setIdentifier(e.target.value);
                setIdentifierError("");
              }}
            />
            {identifierError && <p className="errorMessage">{identifierError}</p>}
    
          </div>

          <div className="signinInputs">
          <label>Password:</label>
            <div className="passwordContainer">
            <input
                type={showPassword ? "text" : "password"}
                value={password}
                className={passwordError ? "input-error" : ""}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setPasswordError("");
                }}
              />
              <span onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? <FaEye /> : <FaEyeSlash />}
              </span>
            </div>
          {passwordError && <p className="errorMessage">{passwordError}</p>}
        
            <div className="forgotPassword">
              <span>Forgot Password?</span>
            </div>
          </div>

          <div className="btns">
          
          {loginError && <p className="error-message login-error">{loginError}</p>}

            <button type="submit" className="signinBtn">
              Sign in
            </button>
            {/* <p>Or</p>
            <button type="button" className="googleBtn">
              <FcGoogle className="googleIcon"/>
              Login with Google
            </button> */}
            <h5>
              Don't have an account?{" "}
              <Link href="/component/Signup">
                <span>Sign Up</span>
              </Link>
            </h5>
          </div>
        </form>
      </div>

      <div className="signinImg">
        <div className="logoImg">
          <img src="/image/SignInLogo.png" alt="logo" width={100} height={100} />
        </div>
        <div className="logoImg1">
          <img src="/image/rb_757.png" alt="Sign In" width={200} height={200} />
        </div>
      </div>
    </div>
  );
};

export default SignIn;
