"use client";
import React from "react";
import  "./Card.scss";
import Image from "next/image";
import ScrollToTop from "@/app/component/ScrollToTop/page";

const Card = () => {
  // Example course data
  const courses = [
    {
      title: "Web Development Bootcamp",
      details:
        "Introduction to Web Design: From Basics to Advanced - Explained in Tamil",
      image: "/image/card.jpeg", 
      price: 5000,
      discount: 50, 
    },
    {
      title: "Advanced JavaScript Course",
      details:
        "Deep dive into JavaScript concepts, ES6+, and advanced patterns.",
      image: "/image/card.jpeg", 
      price: 6000,
      discount: 60, 
    },
  ];

  return (
    <div className="card">
      <div className="cardContainer">
        <div className="cardHeader">
          <h2>Your Cart</h2>
        </div>

        <div className="cardContent">
          <div className="cardRowHeader">
            <p className="courseImage">Course</p>
            <p className="courseDetails">Details</p>
            <p className="coursePrice">Price</p>
            <p className="courseDiscount">Discount</p>
            <p className="courseTotal">Total</p>
          </div>

          {/* Mapping over the courses array */}
          {courses.map((course, index) => {
            const totalPrice = course.price - course.discount;
            return (
              <div className="cardRow" key={index}>
                <div className="courseImage">
                  <img
                    src={course.image}
                    width={200}
                    height={200}
                    alt={`Course Image for ${course.title}`}
                  />
                </div>
                <p className="courseDetails">{course.details}</p>
                <p className="coursePrice">₹{course.price}</p>
                <p className="courseDiscount">₹{course.discount}</p>
                <p className="courseTotal">₹{totalPrice}</p>
              </div>
            );
          })}
        </div>
      </div>
      <ScrollToTop/>
    </div>
  );
};

export default Card;
