"use client"; 
import "./CoursesDetails.scss";
import { MdKeyboardArrowDown, MdClose } from "react-icons/md";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { hasUserPurchasedCourse } from "@/app/services/api";
import "./Tab.scss";
import { FaRegEye } from "react-icons/fa"
import { CiLock } from "react-icons/ci";

const TabComponent = ({ courseData }) => {
  const [activeTab, setActiveTab] = useState(1);
  const [purchaseStatus, setPurchaseStatus] = useState(null);
  
  const courseId = courseData.id;

  const instructorId = courseData.createdById;
  console.log("Instructor Id",instructorId);

  console.log(courseData);
  
  const user = useSelector(state => state.auth?.user || null);
  const userId = user?.id || null; 
  console.log(purchaseStatus);

  const [instructorData, setInstructorData] = useState(null);
  console.log(instructorData);

  const [showVideo, setShowVideo] = useState(false);
  const [videoUrl, setVideoUrl] = useState("");
  const [activeIndex, setActiveIndex] = useState(null);  

  useEffect(() => {
    const fetchInstructor = async () => {
      if (!instructorId) return;
  
      try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/public/instructor/getInstructor?userId=${instructorId}`);

        if (!response.ok) throw new Error("Failed to fetch instructor");
  
        const responseData = await response.json();
        console.log("API Response:", responseData);
  
        if (!Array.isArray(responseData) || responseData.length === 0) {
          console.error("No instructor found");
          return;
        }
  
        setInstructorData(responseData[0]); 
      } catch (error) {
        console.error("Error fetching instructor data:", error);
      }
    };
  
    fetchInstructor();
  }, [instructorId]);
  
  
  useEffect(() => {
    const checkPurchaseStatus = async () => {
      if (userId) {
        try {
          const result = await hasUserPurchasedCourse(courseId, userId);
          setPurchaseStatus(result);
        } catch (error) {
          console.error("Error checking purchase status:", error);
          setPurchaseStatus(false); 
        }
      } else {
        setPurchaseStatus(false);
      }
    };

    checkPurchaseStatus();
  }, [courseId, userId]);

  const handleTabClick = (index) => {
    setActiveTab(index);
  };

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const openVideoPlayer = (url) => {
    setVideoUrl(url);
    setShowVideo(true);
  };

  const closeVideoPlayer = () => {
    setShowVideo(false);
    setVideoUrl("");
  };

  const formatDuration = (duration) => {
    const [minutes, seconds] = duration.split(":").map(Number); 
    const totalMinutes = minutes + seconds / 60; 
    
    const hours = Math.floor(totalMinutes / 60);  
    const remainingMinutes = Math.floor(totalMinutes % 60); 
  
    if (hours === 0) {
      return `${remainingMinutes} minutes`;
    }
  
    return `${hours} hours ${remainingMinutes} minutes`;
  };
  
  const defaultImage = '/image/profile3.jpg';
 
  return (
    <>
      <div className="couresCards">
        <div className="heroTabsContainer">
          <div className="heroTabs">
            {["Overview", "Course Content", "Instructor", "Review"].map(
              (section, index) => (
                <div 
                  key={index} 
                  className={`tab ${activeTab === index + 1 ? "active" : ""}`} 
                  onClick={() => handleTabClick(index + 1)}
                >
              
                  {section}
                </div>
              )
            )}
          </div>
        </div>
        <div className="heroPageContent">
          {activeTab === 1 && (
            <div
              dangerouslySetInnerHTML={{
                __html: courseData?.description || "No description available.",
              }}
            />
          )}
          {activeTab === 2 && (
            <div className="heroTabsCard">
              <h2>Course Content:</h2>
              <div className="questionsContainer">
                {courseData?.modules?.length > 0 ? (
                  courseData.modules.map((module, moduleIndex) => (
                    <div key={module.id} className="question">
                      <div
                        className="just"
                        onClick={() => toggleFAQ(moduleIndex)}
                      >
                        <div className="heroCardHead">
                          <p>{module.title}</p>
                          <span>{formatDuration(module.duration)} to Complete</span>
                        </div>
                        <MdKeyboardArrowDown 
                          className={`arrow ${activeIndex === moduleIndex ? "rotate" : ""}`}
                        />

                      </div>
                      {activeIndex === moduleIndex && (
                        <div className="lessonsContainer">
                          {module.lessons.map((lesson) => (
                            <div key={lesson.id} className="lesson">
                              <div className="allLesson">
                                <p>{lesson.title}</p>
                               
                                <div className="allLessonContent">
                                {(purchaseStatus || lesson.isPreview) ? (
                                  // If accessible, show the video icon
                                  <span onClick={() => openVideoPlayer(lesson.videoUrl)}>
                                    <FaRegEye />
                                  </span>
                                ) : (
                                  // If not accessible, show the locked icon
                                  <span className="lockedIcon">
                                    <CiLock />
                                  </span>
                                )}
                                  <p>{lesson.duration}</p>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))
                ) : (
                  <p>No course content available.</p>
                )}
              </div>
            </div>
          )}

          {activeTab === 3 && (
            <div className="heroTabsCard">
              {instructorData ? (
                <div className="instructor">
                  <div className="instructorContainer">
                    <img
                      src={instructorData?.imageUrl || defaultImage}
                      alt={instructorData?.firstName || "Instructor"}
                      width={100}
                      height={100}
                    
                    />
                    <div className="instructorContent">
                      <h2>{instructorData.firstName || "No Name Found"}</h2>
                      <p>{instructorData.qualification || "No Qualification Found"}</p>
                      <p>{instructorData.instructorBio || "No Bio Available"}</p>
                    </div>
                  </div>
                </div>
              ) : (
                <p>No Instructor Found</p>
              )}
            </div>
          )}


          {activeTab === 4 && (
            <div className="heroTabsCard">
              <div className="reviewContainer">
                <h3>Reviews</h3>
              </div>
            </div>
          )}
        </div>
      </div>

      {showVideo && (
        <div className="video-view">
          <div className="video-view-container">
            <div className="close-icon" onClick={closeVideoPlayer}>
              <MdClose />
            </div>
            <div className="video-view-player">
              <video controls autoPlay>
                <source src={videoUrl} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default TabComponent;


