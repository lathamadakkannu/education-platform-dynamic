"use client";
import React, { useEffect, useState } from "react";
import Loading from "@/app/pages/Loading/page";
import "./ViewAssignment.scss";
import { useSelector } from "react-redux";

const ViewAssignment = ({ assignmentId, onNavigate }) => {

  const user = useSelector((state) => state.auth?.user || null);
  const userId = user?.id || null;
  console.log("User Id",userId);

   useEffect(() => {
      window.scrollTo(0, 0);
    }, []);

  const [assignment, setAssignment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [answers, setAnswers] = useState({});
  const [errors, setErrors] = useState({}); 
  const [timeLeft, setTimeLeft] = useState(null);
  const [markStatus, setMarkStatus] = useState(null);

  const [showForm, setShowForm] = useState(true); 
  const [totalMarksObtained, setTotalMarksObtained] = useState(0);

  const [resultsLoading, setResultsLoading] = useState(true);

  useEffect(() => {
    const fetchAssessmentResults = async () => {
      try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/public/assessmentResult/getAll`);
        
        if (!response.ok) {
          throw new Error("Failed to fetch assessment results");
        }
        const results = await response.json();
  
        // Filter attempts for the current user and assessment
        const userAttempts = results.filter(
          (result) => result.assessmentId === assignmentId && result.userId === userId
        );
  
        // Check if the user has passed before
        const passedAttempts = userAttempts.filter((result) => result.markStatus === "Pass");
  
        // Check if the user's latest attempt was a failure
        const latestAttempt = userAttempts.length > 0 ? userAttempts[userAttempts.length - 1] : null;
        const hasFailed = latestAttempt?.markStatus === "Fail";
  
        // If the user has passed before, hide the form
        if (passedAttempts.length > 0) {
          setShowForm(false);
        }
  
        // Set failure status message if applicable
        if (hasFailed) {
          setMarkStatus("Fail");
        }
  
        // Calculate the total marks obtained in all passing attempts
        const totalScore = passedAttempts.reduce((acc, attempt) =>  attempt.totalMarksObtained, 0);
        setTotalMarksObtained(totalScore);
        
      } catch (error) {
        console.error("Error fetching assessment results:", error);
      } finally {
        setResultsLoading(false); // Mark results as fully loaded
      }
    };
  
    fetchAssessmentResults();
  }, [assignmentId, userId]);
  

  useEffect(() => {
    if (!assignmentId) return;

    const fetchAssignmentDetails = async () => {
      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/public/assessment/getOne/${assignmentId}`
        );
        if (!response.ok) {
          throw new Error("Failed to fetch assessment details");
        }
        const data = await response.json();
        console.log("Fetched Assessment Data:", data);

        setTimeLeft(data.duration * 60);
        setAssignment(data);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    fetchAssignmentDetails();
  }, [assignmentId]);

  const handleAnswerChange = (questionIndex, selectedOption) => {
    setAnswers((prev) => ({
      ...prev,
      [questionIndex]: selectedOption,
    }));

    setErrors((prev) => ({
      ...prev,
      [questionIndex]: "",
    }));
  };


  const handleSubmit = async () => {
    let newErrors = {};
    let updatedAnswers = { ...answers }; 
  
    // Assign "Not Answered" to unanswered questions
    assignment.assessmentQuestions.forEach((_, index) => {
      if (!answers[index]) {
        newErrors[index] = "No option selected";
        updatedAnswers[index] = "Not Answered"; 
      }
    });
  
    setAnswers(updatedAnswers);
  
    const totalMarks = assignment.totalMarks; 
    const passMarks = assignment.passMarks;
    let totalMarksObtained = 0;
  
    // Calculate obtained marks
      const assessmentAnswer = assignment.assessmentQuestions.map((question, index) => {
      const isCorrect = question.correctOption === updatedAnswers[index]; 
      const marksObtained = isCorrect ? question.markForThisQuestion : 0;
  
      totalMarksObtained += marksObtained;
  
      return {
        questionId: question.id,
        selectedOption: updatedAnswers[index],
        isCorrect,
        marksObtained,
      };
    });
  
    const percentage = (totalMarksObtained / totalMarks) * 100;
    const markStatus = totalMarksObtained >= passMarks ? "Pass" : "Fail"; 
  
    const payload = {
      userId, 
      assessmentId: assignment.id,
      totalMarksObtained,
      totalMarks,
      percentage,
      markStatus,
      attemptedAt: new Date().toISOString(),
      assessmentAnswer,
    };
  
    console.log("Submitting API Payload:", JSON.stringify(payload, null, 2));
  
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/public/assessmentResult/add`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
  
      console.log("API Response Status:", response.status);
      const responseData = await response.json();
      console.log("API Response Data:", responseData);
  
      if (!response.ok) {
        throw new Error("Failed to submit assessment");
      }
  
      // alert(`Assignment submitted successfully! Your score: ${totalMarksObtained}/${totalMarks} (${percentage.toFixed(2)}%)`);
      alert(`Assessment submitted successfully!`);
      setTimeout(() => {
        onNavigate("assignment");
      }, 2000);
    } catch (error) {
      console.error("Submission error:", error);
      alert("Error submitting assignment.");
    }
  };
  
  const handleCancel = () => {
    setAnswers({});
    setErrors({});
    alert("Selected answers cleared successfully")
  };
  

  useEffect(() => {
    if (timeLeft === null || timeLeft <= 0) return;
  
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          
          // Show alert before auto-submission
          alert("Time is up! Your form is being submitted automatically.");
  
          // Auto-submit the form
          handleSubmit();
  
          setTimeout(() => {
            onNavigate("assignment");
          }, 1000);
  
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  
    return () => clearInterval(timer);
  }, [timeLeft]);
  
  

  if (loading) return <Loading />;
  if (loading || resultsLoading) return <Loading />;

  if (error) return <p>Error: {error.message}</p>;
  if (!assignment) return <p>No assessment found.</p>;

  return (
    <div className="view-assignment-container">
      <div className="view-assignment-inner">
        <div className="view-assignment-header">
          <h2 className="assignment-title">{assignment.title}</h2>
          <div className="go-back-btn">
            <a onClick={() => onNavigate("assignment")}>Go Back</a>
          </div>
        </div>

        {!showForm ? (
         
          <div className="questions-list">
            
              <div className="answer-status">
                <h2>You have already passed this assessment.</h2>
                <p>
                  Your Total Score: {totalMarksObtained}/{assignment.totalMarks} 
                  ({((totalMarksObtained / assignment.totalMarks) * 100).toFixed(2)}%)
                </p>
              </div>
          
          </div>
     
          ) : (

          <div className="view-assignment-details">
            
            <p className="assignment-info">
              <span>Time Left: </span> {Math.floor(timeLeft / 60)}:{String(timeLeft % 60).padStart(2, "0")}
            </p>

            {markStatus === "Fail" && (
              <div className="fail-message">
                <p>Your assessment result: Fail. Try again.</p>
              </div>
            )}

            <div className="questions-list">
              {assignment.assessmentQuestions?.map((question, index) => (
                <div key={index} className="question-item">
                  <h3>{index + 1}. {question.questionText}</h3>
                  <div>
                    {["A", "B", "C", "D"].map((option) => (
                      <label key={option}>
                        <input
                          type="radio"
                          value={option}
                          name={`q${question.id}`}
                          onChange={() => handleAnswerChange(index, option)}
                          checked={answers[index] === option}
                        />
                        {question[`option${option}`]}
                      </label>
                    ))}
                  </div>
                  {errors[index] && <p className="error-message">{errors[index]}</p>}
                </div>
              ))}
            </div>

            <div className="submit-btn-container">
            <button className="cancel-btn" onClick={handleCancel}>
              Cancel
            </button>
              <button className="submit-btn" onClick={handleSubmit}>
                Submit
              </button>
            </div>
          </div>

        )}
      </div>
    </div>
  );
};

export default ViewAssignment;
