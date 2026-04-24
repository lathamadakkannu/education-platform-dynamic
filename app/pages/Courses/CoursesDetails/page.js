"use client";
import React, { useState } from "react";
import "./CoursesDetails.scss";
import Image from "next/image";
import { RiShoppingCartLine } from "react-icons/ri";
import { FaShare } from "react-icons/fa";
import { FaRegHeart } from "react-icons/fa";
import { MdStarRate } from "react-icons/md";
import { MdKeyboardArrowDown } from "react-icons/md";
import ScrollToTop from "@/app/component/ScrollToTop/page";
import RelatedCourses from "../../RelatedCourses/page";

const CoursesDetails = () => {
  const [activeTab, setActiveTab] = useState(1);

  const handleTabClick = (index) => {
    setActiveTab(index);
  };
  const questions = [
    {
      id: 1,
      title: "Introduction to Web Development",
      duration: "4 hours",
      lessons: [
        {
          title: "Introduction and Setup",
          duration: "30 mins",
          isPreview: true,
        },
        {
          title: "Overview of Web Technologies",
          duration: "40 mins",
          isPreview: false,
        },
        {
          title: "Setting Up a Development Environment",
          duration: "50 mins",
          isPreview: false,
        },
        { title: "Basic HTML and CSS", duration: "60 mins", isPreview: false },
      ],
    },
    {
      id: 2,
      title: "Frontend Development",
      duration: "12 hours",
      lessons: [
        { title: "HTML Fundamentals", duration: "1 hour", isPreview: true },
        {
          title: "CSS Essentials",
          duration: "1 hour 30 mins",
          isPreview: false,
        },
        {
          title: "Responsive Web Design",
          duration: "2 hours",
          isPreview: false,
        },
        {
          title: "JavaScript Basics",
          duration: "1 hour 30 mins",
          isPreview: false,
        },
        { title: "Working with DOM", duration: "2 hours", isPreview: false },
        {
          title: "Introduction to React",
          duration: "3 hours",
          isPreview: true,
        },
        {
          title: "State Management with Redux",
          duration: "1 hour",
          isPreview: false,
        },
      ],
    },
    {
      id: 3,
      title: "Backend Development",
      duration: "16 hours",
      lessons: [
        {
          title: "Understanding Server-Side Programming",
          duration: "1 hour",
          isPreview: false,
        },
        { title: "Node.js Basics", duration: "2 hours", isPreview: false },
        {
          title: "Working with Express.js",
          duration: "2 hours 30 mins",
          isPreview: true,
        },
        {
          title: "Database Design with MongoDB",
          duration: "3 hours",
          isPreview: false,
        },
        { title: "RESTful APIs", duration: "2 hours", isPreview: false },
        {
          title: "Authentication and Authorization",
          duration: "2 hours",
          isPreview: true,
        },
        {
          title: "Deployment and DevOps Basics",
          duration: "3 hours",
          isPreview: false,
        },
      ],
    },
    {
      id: 4,
      title: "Full Stack Project",
      duration: "28 hours",
      lessons: [
        {
          title: "Project Setup and Planning",
          duration: "2 hours",
          isPreview: false,
        },
        {
          title: "Creating the Frontend Layout",
          duration: "5 hours",
          isPreview: false,
        },
        {
          title: "Integrating Backend API",
          duration: "4 hours",
          isPreview: false,
        },
        {
          title: "User Authentication Implementation",
          duration: "4 hours",
          isPreview: false,
        },
        {
          title: "Building Features with React and Redux",
          duration: "6 hours",
          isPreview: false,
        },
        {
          title: "Testing and Debugging",
          duration: "4 hours",
          isPreview: false,
        },
        {
          title: "Deployment and Final Review",
          duration: "3 hours",
          isPreview: false,
        },
      ],
    },
  ];
  const reviews = [
    {
      id: 1,
      userName: "Elisa Joe",
      date: "Nov 9, 2023",
      rating: 5,
      content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore Lorem ipsum dolor elit, sed do eiusmod tempor ut labore Lorem ipsum dolor sit eiusmod tempor ut labore Lorem",
      profileImage: "/image/reviewProfile.png"
    },
    {
      id: 2,
      userName: "John Doe",
      date: "Oct 15, 2023",
      rating: 4,
      content: "Another review content. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque fermentum.",
      profileImage: "/image/reviewProfile.png"
    }
  ];
  
  const [activeIndex, setActiveIndex] = useState(null);
  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };
  return (
    <div className="coursesDetails">
      <div className="coursesDetailsBanner"></div>
      <div className="coursesDetailsContainer">
        <div className="coursesDetailsContents">
          <div className="coursesDetailsHead">
            <p>Web Development</p>
            <h2>Full Stack Web Development</h2>
          </div>
          <div className="coursesDetailsContent">
            <p>
              A comprehensive course that covers the fundamentals and advanced
              concepts of web development, from front-end to back-end
              technologies.
            </p>
          </div>
          <div className="coursesDetailsBtn">
            <button>Buy Now</button>
          </div>
        </div>
        <div className="coursesDetailsCard">
          <img src="/image/coures1.jpeg" width={200} height={200} />
          <div className="cardInfo">
            <p className="cardInfo1">Free</p>
            <p className="cardInfo2">$99.00 Free50% off</p>
          </div>
          <div className="infoBtns">
            <button>
              {" "}
              <RiShoppingCartLine />
              Add Cart
            </button>
            <button>
              <FaRegHeart />
              Add Watchlist
            </button>
          </div>
          <div className="shortInfo">
            <h2>Short Info</h2>

            <div className="shortInfoContents">
              <div className="shortInfoContainer">
                <div className="shortInfoContent">
                  <label htmlFor="">Enrolled </label>
                  <span>:</span>
                  <p>32 students</p>
                </div>
                <div className="shortInfoContent">
                  <label htmlFor="">Duration </label>
                  <span>:</span>
                  <p>29 hours</p>
                </div>
                <div className="shortInfoContent">
                  <label htmlFor="">Level </label>
                  <span>:</span>
                  <p>Beginner</p>
                </div>
                <div className="shortInfoContent">
                  <label htmlFor="">Chapters </label>
                  <span>:</span>
                  <p>32 students</p>
                </div>
              </div>
            </div>
            <div className="shortInfoBtn">
              <button>
                <FaShare /> Share
              </button>
            </div>
          </div>
        </div>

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
              <div className="heroTabsCard">
               
                <div className="heroPageTest">
                  <h2>Web Development Course Overview</h2>
                  <p>
                    The "Full Stack Web Development" course is designed to
                    provide comprehensive training on building modern web
                    applications, covering both front-end and back-end
                    technologies. This course is ideal for aspiring web
                    developers who want to master skills in creating dynamic,
                    responsive, and feature-rich websites.
                  </p>
                </div>
                <div className="heroPageTest">
                  <h2>Course Objectives:</h2>
                  <ul>
                    <li>
                      Equip learners with a strong foundation in front-end
                      development using HTML, CSS, JavaScript, and React.
                    </li>
                    <li>
                      Introduce back-end development concepts with Node.js,
                      Express.js, and MongoDB.
                    </li>
                    <li>
                      Cover essential topics like RESTful API development,
                      authentication, and authorization.
                    </li>
                    <li>
                      Provide hands-on experience through a full-fledged project
                      that integrates front-end and back-end technologies.
                    </li>
                    <li>
                      Prepare learners for real-world challenges with industry
                      best practices, testing, and deployment.
                    </li>
                  </ul>
                </div>
                <div className="heroPageTest">
                  <h2>Key Features:</h2>
                  <ol>
                    <li>
                      <span>Interactive Lessons:</span> Includes step-by-step
                      tutorials, coding challenges, and project-based learning
                      to reinforce concepts.
                    </li>
                    <li>
                      <span>Industry-Standard Tools and Frameworks:</span>:
                      Covers React, Redux, Node.js, Express.js, and MongoDB.
                    </li>
                    <li>
                      <span>Real-World Projects:</span> Students build complete
                      applications, from setup and planning to deployment.
                    </li>
                    <li>
                      <span>Expert Instructors:</span> Experienced professionals
                      guide you through the learning journey.
                    </li>
                    <li>
                      <span>Preview Lessons:</span> Free preview lessons are
                      available for select topics to help students get a taste
                      of the course content.
                    </li>
                  </ol>
                </div>
                <div className="heroPageTest">
                  <h2>Course Content Highlights:</h2>
                  <ul>
                    <li>
                      <span>Introduction to Web Development:</span> Learn about
                      web technologies and set up a development environment.
                    </li>
                    <li>
                      <span>Frontend Development:</span> Master HTML, CSS, and
                      JavaScript fundamentals, along with advanced topics like
                      React and Redux.
                    </li>
                    <li>
                      <span>Backend Development:</span> Explore server-side
                      programming, build RESTful APIs, and manage databases with
                      MongoDB.
                    </li>
                    <li>
                      <span>Full Stack Project:</span> Implement a capstone
                      project that brings together both front-end and back-end
                      skills.
                    </li>
                  </ul>
                </div>
              </div>
            )}
            {activeTab === 2 && (
              <div className="heroTabsCard">
                <h2>Course Content : </h2>
                <div className="questionsContainer">
                  {questions.map((item, index) => (
                    <div key={index} className="question">
                      <p className="just" onClick={() => toggleFAQ(index)}>
                        <div className="heroCardHead">
                          <p>{item.title}</p>
                          <span>{item.duration} to Complete</span>
                        </div>
                        <MdKeyboardArrowDown 
                          className={`arrow ${activeIndex === index ? "rotate" : ""}`}
                        />
                      </p>

                      {activeIndex === index && (
                        <div className="lessonsContainer">
                          {item.lessons.map((lesson, lessonIndex) => (
                            <div key={lessonIndex} className="lesson">
                              <div className="allLesson">
                                <p>{lesson.title}</p>{" "}
                                <div className="allLessonContent">
                                  <p>{lesson.duration} </p>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
            {activeTab === 3 && (
              <div className="heroTabsCard">
                <h2>Instructor</h2>
                <div className="instructor">
              <div className="instructorContainer">
                <img src="/image/instrutor.png" width={150} height={150}/>
                <div className="instructorContent">
                  <h2>Anisha Begam</h2>
                  <p>President of Sales</p>
                </div>
              </div>
              <div className="instructorText">
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Error nobis rerum, qui recusandae animi excepturi consectetur quia illo modi cupiditate numquam mollitia accusantium aspernatur, amet magnam repellendus, fugiat consequuntur! Id.</p>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam dolor veniam quas id minus culpa non accusantium facilis sit tempore!</p>
              </div>
                </div>
              </div>
            )}
            {activeTab === 4 && (
              <div className="heroTabsCard">
          
                <div className="reviewContainer">
                  <h3>Reviews</h3>
                  {reviews.map((review, index) => (
                    <div key={review.id}>
                      <div className="reviewContent">
                        <div className="reviewProfile">
                          <img src={review.profileImage} width={55} height={90} />
                        </div>

                        <div className="reviewDetails">
                          <div className="userName">
                            <h4>{review.userName}</h4>
                            <p>{review.date}</p>
                          </div>

                          <div className="reviewRating">
                            <div className="reviewStars">
                              {[...Array(review.rating)].map((_, starIndex) => (
                                <MdStarRate key={starIndex} />
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="reviewData">
                        <p>{review.content}</p>
                      </div>
                    </div>
                  ))}
                </div>

              </div>
            )}
          </div>
          <RelatedCourses/>
        </div>
      </div>
      <ScrollToTop/>
    </div>
  );
};

export default CoursesDetails;
