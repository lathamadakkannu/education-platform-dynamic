"use client";
import React, { useRef,useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import "./DetailCourse.scss"; // Import external CSS
import { API_URL } from "@/app/services/useAxiosInstance";
import Loading from "@/app/pages/Loading/page";
import { IoIosLock } from "react-icons/io";
import { useSelector } from "react-redux";
import { FaRegEye } from "react-icons/fa"
import { CiLock } from "react-icons/ci";
import { hasUserPurchasedCourse } from "@/app/services/api";

const CourseDetails = ({ courseId, onNavigate }) => {
  
  console.log("Cousre Id:",courseId);

  const router = useRouter();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  

  const user = useSelector(state => state.auth?.user || null);
  const userId = user?.id || null;

  console.log("User Id",userId);
  
  const [purchaseStatus, setPurchaseStatus] = useState(null);

  console.log(purchaseStatus);
  
  const [course, setCourse] = useState(null);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [visibleModules, setVisibleModules] = useState(1); 

  const handleShowMore = () => {
    setVisibleModules((prev) => prev + 1); 
  };

  const handleShowLess = () => {
    setVisibleModules((prev) => Math.max(1, prev - 1)); 
  };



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


  useEffect(() => {
    if (!courseId) return;
  
    const fetchCourseDetails = async () => {
      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/public/course/getOne/${courseId}`
        );
  
        if (!response.ok) {
          throw new Error(`Failed to fetch course details: ${response.status}`);
        }
  
        const data = await response.json();
        setCourse(data);
  
        let initialVideo = null;
  
        if (data.modules) {
          for (const module of data.modules) {
            if (module.lessons?.length > 0) {
              // Try to get the first preview lesson
              initialVideo = module.lessons.find((lesson) => lesson.isPreview);
              if (!initialVideo) {
                // If no preview lesson, take the first lesson in the first module
                initialVideo = module.lessons[0];
              }
              break; // Stop after the first module
            }
          }
        }
  
        setSelectedVideo(initialVideo);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    };
  
    fetchCourseDetails();
  }, [courseId]);
  

  const handleVideoSelect = (lesson) => {
    if (lesson.isPreview || purchaseStatus) {
      setSelectedVideo({ ...lesson }); 
    } else {
      alert("This lesson is locked. Please purchase the course to access it.");
    }
  };
  

  const videoRef = useRef(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(error => console.error("Autoplay blocked:", error));
    }
  }, [selectedVideo]);
  

  if (loading)
    return (
      <p>
        <Loading />
      </p>
    );
  if (error) return <p>Error: {error.message}</p>;
  if (!course) return <p>No course found.</p>;

  // useEffect(() => {
  //   window.scrollTo(0, 0); // Scroll to top when component mounts
  // }, []);
  

  return (
    <div className="course-details">
    
   
    <div className="video-container">
      <h2>{course.title}</h2>
      {selectedVideo && (
        <video key={selectedVideo.videoUrl} controls autoPlay={purchaseStatus} controlsList="nodownload " disablePictureInPicture>
          <source src={selectedVideo.videoUrl} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      )}
      <h1>{selectedVideo?.title}</h1>
      <h2>{course.shortDescription}</h2>
      <p dangerouslySetInnerHTML={{ __html: course.description }} />
    </div>

    <div className="module-list-container">
  
     <div className="go-back-btn">
        <a  onClick={() => onNavigate("my-courses")}>Go Back</a>
      </div> 

      <div className="module-list">
        <h3>Course Modules</h3>
        {course.modules?.slice(0, visibleModules).map((module) => (
          <div key={module.id} className="module">
            <h4>{module.title}</h4>

            {module.lessons?.map((lesson) => (
              <div key={lesson.id} className="lesson-item" onClick={() => handleVideoSelect(lesson)}>
                <div className="module-video-details">
                  {lesson.videoUrl ? (
                    <video className="lesson-video small-video" controlsList="nodownload noplaybackrate">
                      <source src={lesson.videoUrl} type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>
                  ) : (
                    <p>No video available</p>
                  )}
                </div>

                <div className="module-details">
                  <h2 className="lesson-title">{lesson.title}</h2>
                  {lesson.thumbnailImgUrl && (
                    <img 
                      src={lesson.thumbnailImgUrl} 
                      alt={lesson.title} 
                      className="lesson-thumbnail" 
                    />
                  )}
                </div>
              </div>
            ))}
          </div>
        ))}

        <div className="module-buttons">
          {visibleModules < course.modules?.length && (
            <button className="show-more-btn" onClick={handleShowMore}>
              Show More
            </button>
          )}
          {visibleModules > 1 && (
            <button className="show-less-btn" onClick={handleShowLess}>
              Show Less
            </button>
          )}
        </div>
      </div>

    </div>
    </div>
  
  );
};


export default CourseDetails;
