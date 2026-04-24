"use client";
import React, { useState } from "react";
import "./Contact.scss";
import { CiMail } from "react-icons/ci";
import { FaPhone, FaMapLocation } from "react-icons/fa6";
import ScrollToTop from "@/app/component/ScrollToTop/page";

const details = [
  { id: 1, img: "/image/contactImg2.png", icon: <CiMail />, info: "educationplatform@gmail.com" },
  { id: 2, img: "/image/contactImg2.png", icon: <FaPhone />, info: "+91 12345 67890" },
  { id: 3, img: "/image/contactImg2.png", icon: <FaMapLocation />, info: "123 Anna Salai street, North Side of Ganapathy Temple, Tamil Nadu." },
];

const Contact = () => {
    const [formData, setFormData] = useState({
        id: 0,  
        name: "",
        emailId: "",  
        phoneNumber: "",
        description: "",  
      });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/public/contact/add`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData), 
        }
      );

      const result = await response.json(); 
      if (response.ok) {
        alert("Form Submitted Successfully!");
        setFormData({
          id: 0,
          name: "",
          emailId: "",
          phoneNumber: "",
          description: "",
        }); 
      } else {
        alert("Error submitting form!");
        console.error("Error:", result);
      }
    } catch (error) {
      alert("Error submitting form!");
      console.error("Error:", error);
    }
  };

  return (
    <div className="contactContainer">
      <h2>
        <span>Contact</span> Us
      </h2>
      <div className="contactImg"></div>

      <div className="contactCards">
        <div className="contactRow">
          {details.map((detail) => (
            <div key={detail.id} className="contactCol">
              <div className="contactCard">
                <div className="contactHead">
                  <img src={detail.img} alt={`Contact ${detail.id}`} />
                </div>
                <div className="contactDetails">
                  <h4>{detail.icon}</h4>
                  <p>{detail.info}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="contactForm">
        <h3>Send Us a Mail</h3>
        <form onSubmit={handleSubmit}>
          <div className="formContainer">
            <div className="inputContainer">
              <div className="inputs">
                <input
                 type="text"
                 id="name"
                 name="name"
                 value={formData.name}
                  placeholder="Name" 
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="inputs">
                <input
                  type="email"
                  id="emailId"
                  name="emailId"
                  placeholder="Email"
                  value={formData.emailId}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="inputContainer">
              <div className="inputs">
                <input
                 type="text"
                 id="phoneNumber"
                 name="phoneNumber"  
                  placeholder="Phone no"
                  value={formData.phoneNumber}
                  onChange={handleChange}
                  required
                   
                />
              </div>
            </div>

            <div className="textArea">
              <textarea
                id="description" 
                name="description" 
                placeholder="Text Here"
                value={formData.description}
                onChange={handleChange}
                required
              />
            </div>

            <div className="submitButton">
              <button type="submit">
                Send Mail
              </button>
            </div>

          </div>
        </form>
      </div>
      <ScrollToTop />
    </div>
  );
};

export default Contact;
