"use client";

import React, { useState } from "react";
import "./Signup.scss";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import Link from "next/link";
import axios from "axios";
import { useRouter } from "next/navigation";
import { setAuthState } from "@/app/redux/slice/authSlice";
import { useDispatch } from "react-redux";

const Signup = () => {
  const router = useRouter();
  const dispatch = useDispatch();
  const [formData, setFormData] = useState({
    userDto: {
      id: 0,
      firstName: "",
      lastName: "",
      emailId: "",
      mobileNumber: "",
      password: "",
      confirmPassword: "",
      activeStatus: true,
      roleId: 3,
      userProfile: "string",
      createdDate: new Date().toISOString(),
      modifiedDate: new Date().toISOString(),
    },
    studentDto: {
      id: 0,
      studentBio: "string",
      qualification: "string",
      activeStatus: true,
      userId: 0,
    },
  });
  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // Form validation
  const validateForm = () => {
    const newErrors = {};
    if (!formData.userDto.firstName.trim())
      newErrors.firstName = "First name is required.";
    if (!formData.userDto.lastName.trim())
      newErrors.lastName = "Last name is required.";
    if (!formData.userDto.emailId.trim()) {
      newErrors.emailId = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.userDto.emailId)) {
      newErrors.emailId = "Invalid email format.";
    }
    if (!formData.userDto.mobileNumber.trim()) {
      newErrors.mobileNumber = "Mobile number is required.";
    } else if (!/^\d{10}$/.test(formData.userDto.mobileNumber)) {
      newErrors.mobileNumber = "Enter a valid 10-digit mobile number.";
    }
    if (!formData.userDto.password.trim())
      newErrors.password = "Password is required.";
    if (!formData.userDto.confirmPassword.trim()) {
      newErrors.confirmPassword = "Confirm password is required.";
    } else if (formData.userDto.password !== formData.userDto.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match.";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name.includes(".")) {
      const [parent, child] = name.split(".");
      setFormData((prev) => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: value,
        },
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        userDto: {
          ...prev.userDto,
          [name]: value,
        },
      }));
    }
    setErrors((prev) => ({ ...prev, [name]: "" })); // Clear errors for the field
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const payload = {
      userDto: {
        ...formData.userDto,
      },
      studentDto: {
        ...formData.studentDto,
      },
    };

    try {
      setLoading(true);
      console.log(payload);

    
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/api/public/studentRequest/add`,
        payload
      );
      
      setLoading(false);
      if (response.data) {
        setSuccessMessage("Signup successful! You can now login.");
        setFormData({
          userDto: {
            id: 0,
            firstName: "",
            lastName: "",
            emailId: "",
            mobileNumber: "",
            password: "",
            confirmPassword: "",
            activeStatus: true,
            roleId: 3,
            userProfile: null,
            createdDate: new Date().toISOString(),
            modifiedDate: new Date().toISOString(),
          },
          studentDto: {
            id: 0,
            studentBio: null,
            qualification: null,
            activeStatus: true,
            userId: 0,
          },
        });

        const userData = await response.data;
        console.log("User Data",userData);
        dispatch(setAuthState({ user: userData }));
        
      router.push("/");
      }
    } catch (error) {
      setLoading(false);
      if (error.response?.data?.message) {
        setErrors({ form: error.response.data.message });
      } else {
        setErrors({ form: "An unexpected error occurred. Please try again." });
      }
    }
  };

  return (
    <div className="signupContainer">
      <div className="signupForm">
        <h3>Let's get started</h3>
        <form onSubmit={handleSubmit} >

          <div className="nameContainer">
            <div className="signupInputs">
              <label>First Name</label>
              <input
                type="text"
                name="userDto.firstName"
                value={formData.userDto.firstName}
                onChange={handleChange}
                className={errors.firstName ? "input-error" : ""}
              />
             <p className="error-message">{errors.firstName}</p>

            </div>

            <div className="signupInputs">
              <label>Last Name</label>
              <input
                type="text"
                name="userDto.lastName"
                value={formData.userDto.lastName}
                onChange={handleChange}
              />
                <p className="error-message">{errors.lastName}</p>
            </div>
          </div>

          <div className="signupInputs">
            <label>Email</label>
            <input
            type="email"
            name="userDto.emailId"
            value={formData.userDto.emailId}
            onChange={handleChange}
            className={errors.emailId ? "input-error" : ""}
            />
             <p className="error-message">{errors.emailId}</p>
          </div>

          <div className="signupInputs">
            <label>Mobile Number</label>
            <input
            type="text"
            name="userDto.mobileNumber"
            value={formData.userDto.mobileNumber}
            onChange={handleChange}
            className={errors.mobileNumber ? "input-error" : ""}
            />
            <p className="error-message">{errors.mobileNumber}</p>
          </div>

          <div className="signupInputs">
            <label>Password</label>
            <input
            type="password"
            name="userDto.password"
            value={formData.userDto.password}
            onChange={handleChange}
            className={errors.password ? "input-error" : ""}
            />
            <p className="error-message">{errors.password}</p>
          </div>

          <div className="signupInputs">
            <label>Confirm Password</label>
            <input
            type="password"
            name="userDto.confirmPassword"
            value={formData.userDto.confirmPassword}
            onChange={handleChange}
            className={errors.confirmPassword ? "input-error" : ""}
            />
             <p className="error-message">{errors.confirmPassword}</p>
          </div>

          <p className="error-message">{errors.general}</p>

          <div className="btns">
            <button type="submit" className="signupBtn">
              Sign Up
            </button>
            <h5>
              Already have an account?{" "}
              <Link href="/component/SignIn">
                <span>Sign in</span>
              </Link>
            </h5>
          </div>
        </form>
      </div>

      <div className="signupImg">
        <div className="logoImg">
          <img src="/image/CareerScaling-logo.png" alt="logo" width={100} height={100} />
        </div>
        {/*        
        <div className="demoImg">
        <img src="/image/signIn.jpg" alt="Sign Up" width={100} height={100} />
        </div> */}
      </div>
    </div>
  );
};

export default Signup;
