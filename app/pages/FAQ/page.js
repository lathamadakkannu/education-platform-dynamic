
"use client"

import React, { useState } from "react";
import { MdKeyboardArrowDown } from 'react-icons/md'; 
import "./Faq.scss";
import ScrollToTop from "@/app/component/ScrollToTop/page";

const Faq = () => {
    const [activeIndex, setActiveIndex] = useState(null);

    const questions = [
        {
            question: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed",
            answer: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed"
        },
        {
            question: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed",
            answer: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed"
        },
        {
            question: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed",
            answer: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed"
        },
        {
            question: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed",
            answer: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed"
        },
        {
            question: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed",
            answer: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed"
        },

        {
            question: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed",
            answer: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed"
        },
        {
            question: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed",
            answer: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed"
        },
        
    ];

    const toggleFAQ = index => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    return (
        <div className="faqContainer">
            <div className="questionContainer">
                <div className="qaBg">
                <div className="qnImg">
                <img src="/image/faqImg.png" alt="FAQ Background" className="qnImg" />

                </div>
                </div>
                
                <div className="qnHead">
                    <h3>Frequently Asked <span>Questions</span></h3>
                    <p>Questions you might ask about product and services</p>
                </div>
            </div>

            <div className="questionsContainer">
                {questions.map((item, index) => (
                    <div key={index} className="question">
                       <button onClick={() => toggleFAQ(index)}>
                        <span>{item.question}</span>
                        <MdKeyboardArrowDown className={`arrow ${activeIndex === index ? "rotate" : ""}`} />
                    </button>

                        <div className={`answer ${activeIndex === index ? "show" : ""}`}>
                            <p>{item.answer}</p>
                        </div>

                    </div>
                ))}
            </div>
            <ScrollToTop/>
        </div>
    );
};

export default Faq;
