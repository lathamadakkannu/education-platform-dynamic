"use client";

import React, { useState, useRef } from "react";
import "./Form.scss";
import { CgImage } from "react-icons/cg";
import { useSearchParams } from "next/navigation";
import { API_URL } from "@/app/services/useAxiosInstance";

export default function ApplyForm() {

  const searchParams = useSearchParams(); 
  const careerId = searchParams.get("id");
  console.log("Career Id" , careerId)

  const [showForm, setShowForm] = useState(false);
  const formRef = useRef(null);

  const [errors, setErrors] = useState({});
  
  const [formData, setFormData] = useState({
    id: 0,
    jobPortalId: careerId,
    name: "",
    emailId: "",
    contactNumber: "",
    qualification: "",
    skills: "",
    workExperience: "",
    address: "",
    createdDate: new Date().toISOString(),
    resumeUrl: null,
  });

  console.log("Form Data",formData)


  const handleApplyClick = () => {
    setShowForm(true);
    setTimeout(() => {
      formRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 40);
  };

  const validateForm = () => {
    let newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required.";
    if (!formData.emailId.trim()) {
      newErrors.emailId = "Email is required.";
    } else if (!/^\S+@\S+\.\S+$/.test(formData.emailId)) {
      newErrors.emailId = "Invalid email format.";
    }
    if (!formData.contactNumber.trim()) {
      newErrors.contactNumber = "Phone number is required.";
    } else if (!/^\d{10}$/.test(formData.contactNumber)) {
      newErrors.contactNumber = "Phone number must be 10 digits.";
    }
    if (!formData.qualification.trim()) newErrors.qualification = "Qualification is required.";
    if (!formData.skills.trim()) newErrors.skills = "Skills are required.";
    if (!formData.workExperience.trim()) newErrors.workExperience = "Work experience is required.";
    if (!formData.address.trim()) newErrors.address = "Address is required.";
    
    if (!formData.resumeUrl) {
      newErrors.resumeUrl = "Resume is required.";
    } else if (!(formData.resumeUrl instanceof File)) {
      newErrors.resumeUrl = "Invalid file type.";
    }  else if (formData.resumeUrl.size > 5 * 1024 * 1024) {
      newErrors.resumeUrl = "File size must be less than 5MB.";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    setErrors({ ...errors, [name]: "" });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setFormData({ ...formData, resumeUrl: file });
    setErrors({ ...errors, resumeUrl: "" });
  };


  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const formDataToSend = new FormData();
    formDataToSend.append("jobPortalId", formData.jobPortalId);
    formDataToSend.append("name", formData.name);
    formDataToSend.append("emailId", formData.emailId);
    formDataToSend.append("contactNumber", formData.contactNumber);
    formDataToSend.append("qualification", formData.qualification);
    formDataToSend.append("skills", formData.skills);
    formDataToSend.append("workExperience", formData.workExperience);
    formDataToSend.append("address", formData.address);
    formDataToSend.append("resume", formData.resumeUrl);

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/public/jobApply/add`, {
        method: "POST",
        body: formDataToSend,
      });

      if (!response.ok) {
        const errorMessage = await response.text();
        throw new Error(`Failed to submit job application: ${errorMessage}`);
      }

      alert("Job application submitted successfully!");

      setShowForm(false);
      
      setFormData({
        jobPortalId: careerId,
        name: "",
        emailId: "",
        contactNumber: "",
        qualification: "",
        skills: "",
        workExperience: "",
        address: "",
        resumeUrl: null,
      });

    } catch (error) {
      console.error("Error submitting form:", error);
      alert("Failed to submit job application. Please try again.");
    }
  };


  const handleClose = () => {
    setFormData({
      jobPortalId: careerId,
      name: "",
      emailId: "",
      contactNumber: "",
      qualification: "",
      skills: "",
      workExperience: "",
      address: "",
      resumeUrl: null,
    });
  
    setErrors({}); 
    setShowForm(false);
  };

  
  
  return (
    <div>  
        <div className="formContainer">

        <div className="applyBtn">
          <button onClick={handleApplyClick}>Apply</button>
        </div>

        {showForm && ( 

          <form ref={formRef} onSubmit={handleSubmit}>
             <h3>Application Form</h3>
              <div className="inputContainer">
                <div className="inputs">
                  <label>Name</label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleChange}
                    maxLength={100}
                  />
                  {errors.name && (
                    <p className="errorMessage">{errors.name}</p>
                  )}
                </div>
                <div className="inputs">
                  <label>Email Id</label>
                  <input
                    type="email"
                    name="emailId"
                    placeholder="Enter your email"
                    value={formData.emailId}
                    onChange={handleChange}
                    maxLength={100}
                  />
                  {errors.emailId && (
                    <p className="errorMessage">{errors.emailId}</p>
                  )}
                </div>
              </div>

              <div className="inputContainer">
                <div className="inputs">
                <label>Qualification</label>
                  <input
                    type="text"
                    name="qualification"
                    placeholder="Enter your Qualification"
                    value={formData.qualification}
                    onChange={handleChange}
                    maxLength={200}
                  />
                  {errors.qualification && (
                    <p className="errorMessage">{errors.qualification}</p>
                  )}
                </div>
                <div className="inputs">
                <label>Skills</label>
                  <input
                    type="text"
                    name="skills"
                    placeholder="Enter your skills"
                    value={formData.skills}
                    onChange={handleChange}
                    maxLength={200}
                  />
                  {errors.skills && (
                    <p className="errorMessage">{errors.skills}</p>
                  )}
                </div>
              </div>

              <div className="inputContainer">
                
                <div className="inputs">
                <label>Work Experience</label>
                <input
                    type="text"
                    name="workExperience"
                    placeholder="Enter your work experience"
                    value={formData.workExperience}
                    onChange={handleChange}
                    maxLength={100}
                  />
                  {errors.workExperience && (
                    <p className="errorMessage">{errors.workExperience}</p>
                  )}

                </div>

                <div className="inputs">
                  <label>Phone Number</label>
                  <input
                    type="tel"
                    name="contactNumber"
                    pattern="[0-9]{10}"
                    placeholder="Enter your mobile number"
                    value={formData.contactNumber}
                    onChange={handleChange}
                   maxLength={10}
                  />
                  {errors.contactNumber && (
                    <p className="errorMessage">{errors.contactNumber}</p>
                  )}
                </div>
              </div>

              <div className="inputs">
              <label>Address</label>
                  <input
                    type="text"
                    name="address"
                    placeholder="Enter your address"
                    value={formData.address}
                    onChange={handleChange}
                    
                    maxLength={200}
                  />
                  {errors.address && (
                    <p className="errorMessage">{errors.address}</p>
                  )}
                </div>


                <div className="fileUpload">
                 <h3>Upload Your Resume</h3>
                  <div className="fileUploadContainer">
                    <div className="fileUploadContent">
                      <CgImage />
                      <p>Drag or Browse</p>
                      <p className="fileSizeInfo">PNG, PDF (max 5MB)</p>
                    </div>
                    <input
                      type="file"
                      onChange={(e) => setFormData({ ...formData, resumeUrl: e.target.files[0] })}
                    />
                  </div>
                  {errors.resumeUrl && (
                      <p className="errorMessage">{errors.resumeUrl}</p>
                  )}
              </div>

              <div className="Btns">

              <div className="closeBtn">
                <button type="button" onClick={handleClose}>Close</button>
              </div>

              <div className="submitBtn">
                <button type="submit">Submit</button>
              </div>
              </div>
            </form>
             )}
        </div>
     
      
    </div>
  );
}
