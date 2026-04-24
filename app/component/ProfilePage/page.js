"use client";

import { useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import Dashboard from './Dashboard/page';
import { IoIosCloseCircleOutline } from "react-icons/io";
import { FaBars } from 'react-icons/fa';
import './ProfilePage.scss';
import { LuLayoutDashboard } from "react-icons/lu";
import MyCourses from './MyCourses/page';
import Settings from './Settings/page';
import Assignment from './Assignment/page';
import RegisteredEvent from './RegisteredEvent/page';
import Loading from '@/app/pages/Loading/page';
import { MdPlayLesson } from "react-icons/md";
import { MdEvent } from "react-icons/md";
import { CiSettings } from "react-icons/ci";
import { PiExam } from "react-icons/pi";
import CourseDetails from './MyCourses/DetailCourse';
import ViewAssignment from './Assignment/ViewAssignment';

const ProfilePage = () => {
  const router = useRouter();
  
 const isAuthenticated = useSelector(state => state.auth?.isAuthenticated);
  console.log("Redux auth state:", isAuthenticated);

  const user = useSelector(state => state.auth.user);
  
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [activeSection, setActiveSection] = useState('dashboard'); 

  const activeSections = useSelector((state) => state.search.activeSection);
  console.log(activeSections);
 
  useEffect(() => {
    if (activeSections) {
      setActiveSection(activeSections);
      
    }
  }, [activeSections]);


  const [selectedCourseId, setSelectedCourseId] = useState(null);
  const [selectedAssignmentId, setSelectedAssignmentId] = useState(null);

  const [isHydrated, setIsHydrated] = useState(false);


  useEffect(() => {
    setIsHydrated(true); 

    if (isHydrated && !isAuthenticated) {
        router.push("/component/SignIn");
    }
  }, [isHydrated, isAuthenticated, router]);
  
  if (!isHydrated) {
    return <div><Loading /></div>;
  }

  if (isAuthenticated === null) {
    return <div>Redirecting...</div>;
  }

  
 const toggleSidebar = () => {
  setIsSidebarOpen(!isSidebarOpen);
};

const handleSectionChange = (section, id = null, courseId = null) => {
  setActiveSection(section);

  if (section === "course-details") {
    setSelectedCourseId(id);
  }

  if (section === "view-assignment") {
    setSelectedAssignmentId(id);
  }

  if (section === "assignment") {
    setSelectedCourseId(courseId);
  }

  if (window.innerWidth <= 854) {
    setIsSidebarOpen((prevState) => !prevState);
  }
};

  return (
   <div className="profile">
        <div className="profile-container">
            {/* Sidebar */}
            <div className={`profile-sidenav ${isSidebarOpen ? 'open' : 'closed'}`}>
                <div className="menu" onClick={toggleSidebar}>
                <IoIosCloseCircleOutline />
                </div>
                <div className="sideNav-lists">
                    <div   className={`sideNav-list ${activeSection === 'dashboard' ? 'active' : ''}`} 
                            onClick={() => handleSectionChange('dashboard')}>
                            <LuLayoutDashboard /><p>Dashboard </p>
                    </div>
                    <div   className={`sideNav-list ${activeSection === 'my-courses' ? 'active' : ''}`} 
                            onClick={() => handleSectionChange('my-courses')}>
                            <MdPlayLesson /><p>My Courses </p>
                    </div>
                    <div   className={`sideNav-list ${activeSection === 'assignment' ? 'active' : ''}`} 
                            onClick={() => handleSectionChange('assignment')}>
                            <PiExam /><p>Assessment </p>
                    </div>
                    <div   className={`sideNav-list ${activeSection === 'registeredEvent' ? 'active' : ''}`} 
                            onClick={() => handleSectionChange('registeredEvent')}>
                            <MdEvent /><p>Registered Event </p>
                    </div>
                    <div   className={`sideNav-list ${activeSection === 'setting' ? 'active' : ''}`} 
                            onClick={() => handleSectionChange('setting')}>
                            <CiSettings /><p>Settings </p>
                    </div>
                </div>
            </div>
            
            {/* Content Area */}
            <div className="profile-content">
                <div className="profile-head">
                <div className="menu" onClick={toggleSidebar}>
                        <FaBars />
                    </div>
                    <div className="text">
                        <h2>Dashboard</h2>
                    </div>
                </div>
                <div className="main-content">
                    {activeSection === 'dashboard' && (
                      <>
                        <Dashboard />
                      </>
                        )}
                      {activeSection === "my-courses" && <MyCourses onNavigate={handleSectionChange} />}


                      {activeSection === "course-details" && (
                        <CourseDetails courseId={selectedCourseId} onNavigate={handleSectionChange} />
                      )}


                        {activeSection === "assignment" && (
                          <Assignment onNavigate={handleSectionChange} />
                        )}


                        {activeSection === "view-assignment" && (
                          <ViewAssignment
                            assignmentId={selectedAssignmentId}
                            onNavigate={handleSectionChange}
                          />
                        )}


                        {activeSection === 'registeredEvent' && (
                      <>
                        <RegisteredEvent />
                      </>
                      
                        )}
                        {activeSection === 'setting' && (
                      <>
                        <Settings />
                      </>
                        )}
                </div>
                {/* Other content goes here */}
            </div>
        </div>
    </div>
  );
};

export default ProfilePage;
