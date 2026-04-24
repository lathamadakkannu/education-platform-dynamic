"use client";

import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import "./Dashboard.scss";
import Loading from "@/app/pages/Loading/page";

const Dashboard = () => {
  const router = useRouter();
  const isAuthenticated = useSelector((state) => state.auth?.isAuthenticated);
  console.log("Authenticated",isAuthenticated);
  
  const user = useSelector((state) => state.auth?.user || null);
  const userId = user?.id || null;
  //const userId = 2;
  console.log("User ID",userId);
  
  const roleId = useSelector(state => state.auth?.user?.roleId);
  //const roleId=3;
  console.log("Role ID:", roleId);


  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/component/SignIn");
    }
  }, [isAuthenticated, router]);


  const fetchDashboardData = async () => {
    if (!userId || !roleId) return;
  
    try {
      setLoading(true);
      let endpoint = "";
  
      if (roleId === 1) {
        // Admin API
        endpoint = `${process.env.NEXT_PUBLIC_API_URL}/api/public/assessment/counts/admin`;
        console.log("Fetching from admin:", endpoint);
      } else if (roleId === 2) {
        // Instructor API
        endpoint = `${process.env.NEXT_PUBLIC_API_URL}/api/public/assessment/counts/instructor/${userId}`;
        console.log("Fetching from Instructor:", endpoint);
      } else if (roleId === 3) {
        // Student API
        endpoint = `${process.env.NEXT_PUBLIC_API_URL}/api/public/assessment/counts/students/${userId}`;
        console.log("Fetching from Student:", endpoint);
      }
  
      const response = await fetch(endpoint);
      const data = await response.json();
      console.log("API Response for dashboard:", data);
      setDashboardData(data);
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
    } finally {
      setLoading(false);
    }
  };
  
  useEffect(() => {
    fetchDashboardData();
  }, [userId, roleId]);
  
  
  return (
    <>
      {loading ? (
      <Loading />
        ) : dashboardData ? (
          <div className="dashboard-container">
            {roleId === 1 ? ( // Admin
              <>
                <div className="dashboard-card">
                <h3>Total Instructors</h3>
                <p>{dashboardData?.totalInstructors}</p>
                </div>
                <div className="dashboard-card">
                <h3>Total Students</h3>
                <p>{dashboardData?.totalStudents}</p>
                </div>
                <div className="dashboard-card">
                <h3>Total Courses</h3>
                <p>{dashboardData?.totalCourses}</p>
                </div>
              
              </>
            ) : roleId === 2 ? ( // Instructor
              <>
                <div className="dashboard-card">
                  <h3>Total Earnings</h3>
                  <p>${dashboardData.totalAmount}</p>
                </div>
                <div className="dashboard-card">
                  <h3>Total Courses Created</h3>
                  <p>{dashboardData.totalCoursesCreated}</p>
                </div>
                <div className="dashboard-card">
                  <h3>Total Assessments Created</h3>
                  <p>{dashboardData.totalAssessmentsCreated}</p>
                </div>
              </>
            ) : roleId === 3 ? ( // Student
              <>
                <div className="dashboard-card">
                  <h3>Total Assessments</h3>
                  <p>{dashboardData.totalAssessments}</p>
                </div>
                <div className="dashboard-card">
                  <h3>Total Completed Assessments</h3>
                  <p>{dashboardData.totalCompletedAssessments}</p>
                </div>
                <div className="dashboard-card">
                  <h3>Total Courses Purchased</h3>
                  <p>{dashboardData.totalCoursesPurchased}</p>
                </div>
              </>
            ) : (
              <p>Invalid role</p>
            )}
          </div>
        ) : (
          <p>No data available</p>
        )}


    </>
  );
};

export default Dashboard;
