"use client";
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import Pagination from "@/app/utils/Pagenation/Pagenation";
import { GoClock } from "react-icons/go";
import "./Assignment.scss";
import { useRouter } from "next/navigation";
import { CiSearch } from "react-icons/ci";
import Loading from "@/app/pages/Loading/page";

const Assignment = ({ onNavigate}) => {
  const router = useRouter(); 

  const user = useSelector((state) => state.auth?.user || null);
  const userId = user?.id || null;

  const [assignments, setAssignments] = useState([]);
  const [filteredAssignments, setFilteredAssignments] = useState([]);

  const [statusMap, setStatusMap] = useState({});

  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(0);
  const itemsPerPage = 6;
  
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
  
      try {
        // Fetch assignments
        const assignmentResponse = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/public/assessment/getAssessmentByUser?userId=${userId}`
        );
        
        if (!assignmentResponse.ok) throw new Error("Failed to fetch assignments");
        
        const assignmentData = await assignmentResponse.json();
        setAssignments(assignmentData);
        setFilteredAssignments(assignmentData);
  
        // Fetch mark status
        const statusResponse = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/public/assessmentResult/getAll`);

        if (!statusResponse.ok) throw new Error("Failed to fetch assessment results");
        const statusData = await statusResponse.json();
  
        // Filter results by userId
        const userResults = statusData.filter((result) => result.userId === userId);
  
        // Create a map with assessmentId as key and final status
        const statusMapping = {};
        userResults.forEach(({ assessmentId, markStatus }) => {
          if (!statusMapping[assessmentId]) statusMapping[assessmentId] = markStatus;
          if (markStatus === "Pass") statusMapping[assessmentId] = "Pass";
        });
  
        // Convert remaining "Fail" statuses to "Fail"
        Object.keys(statusMapping).forEach((id) => {
          if (statusMapping[id] !== "Pass") statusMapping[id] = "Fail";
        });
  
        setStatusMap(statusMapping);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false); 
      }
    };
  
    if (userId) fetchData();
  }, [userId]);
  

  useEffect(() => {
    const filtered = assignments.filter((assignment) =>
      assignment.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredAssignments(filtered);
    setCurrentPage(0);
  }, [searchTerm, assignments]);


  const startIndex = currentPage * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedAssignments = filteredAssignments.slice(startIndex, endIndex);
  const pageCount = Math.ceil(filteredAssignments.length / itemsPerPage);

  if (loading) return <p><Loading /></p>;
  if (error) return <p>Error: {error.message}</p>;

 
  return (
    <div className="assessment-container">
      <div className="assessment-container-inner">
        <div className="assessment-header">
          <h2>Assessments</h2>
        </div>
        <div className="assessment-filter">
          <div className="search-filter">
            <label>
              <CiSearch />
            </label>
            <input
              type="text"
              placeholder="Search assignments..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
        {/* <div className="assignment-list">
          {paginatedAssignments.length ? (
            paginatedAssignments.map((assignment, index) => (
              <div key={index} className="assessment-card">
                <div className="card-content">
                  <h1 className="card-title">{assignment.title}</h1>
                  <p className="assignment-info"><span>Duration: </span>{assignment.duration}</p>
                  <p className="assignment-info"><span>Marks: </span>{assignment.totalMarks}</p>
                 
                </div>
                <button className="details-btn"   
                    key={assignment.id} 
                    onClick={() => onNavigate("view-assignment", assignment.id)}>
                    Start Assessment
                </button>
              </div>
            ))
          ) : (
            <p>No assessments match your search.</p>
          )}
        </div> */}

        <div className="assignment-list">
          {paginatedAssignments.length ? (
            paginatedAssignments.map((assignment, index) => (
              <div key={index} className="assessment-card">
                <div className="card-content">
                  <h1 className="card-title">{assignment.title}</h1>
                  <p className="assignment-info"><span>Duration: </span>{assignment.duration}</p>
                  <p className="assignment-info"><span>Marks: </span>{assignment.totalMarks}</p>
                  <p className="assignment-info">
                    <span>Mark Status: </span>{statusMap[assignment.id] || "Not Attend"}
                  </p> 

                </div>
                <button
                  className="details-btn"
                  key={assignment.id}
                  onClick={() => onNavigate(
                    "view-assignment",
                    assignment.id
                  )}
                >
                  {statusMap[assignment.id] === "Pass" 
                    ? "View Results" 
                    : statusMap[assignment.id] === "Fail" 
                    ? "Reassessment" 
                    : "Start Assessment"}
                </button>

              </div>
            ))
          ) : (
            <p>No assessments match your search.</p>
          )}
        </div>

        <Pagination
          currentPage={currentPage}
          pageCount={pageCount}
          setCurrentPage={setCurrentPage}
        />
      </div>
    </div>
  );
};

export default Assignment;
