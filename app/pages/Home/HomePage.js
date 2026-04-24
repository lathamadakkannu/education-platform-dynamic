"use client"; 
import Link from "next/link";
import { useEffect, useState } from "react";
import { IoIosArrowDropleft } from "react-icons/io";
import { IoIosArrowDropright } from "react-icons/io";
import { FaFileAlt } from "react-icons/fa";
import { FaPhone } from "react-icons/fa";
import { useRouter } from "next/navigation"; 
import ScrollToTop from "@/app/component/ScrollToTop/page";
import { FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";

import "./Home.scss"

export default function HomePage({ data }) {
console.log("Home Data",data);

const router = useRouter();

  const [cardsData, setCardsData] = useState(data.initialCourses);  
  const [cardDatas, setCardDatas] = useState(data.cardData);
  const [homedata, setHomeData] = useState(data.homeData);
  const [eventData, setEventData] = useState(data.eventData);
  const [newsData, setNewsData] = useState(data.newsData);
  
  const [sectionEducationData, setFectionEducationData] = useState(data.sectionEducationData);
  const [totalData, setTotalData] = useState(data.totalData);
  const [sectionData, setSectionData] = useState(data.sectionData);
  const [testimonials, setTestimonials] = useState(data.testimonials);
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(4);

  useEffect(() => {
    const updateCardsPerView = () => {
      const width = window.innerWidth;
      console.log("Window width:", width);
      if (width < 600) {
        setCardsPerView(1);
      } else if (width < 1024) {
        setCardsPerView(2);
      } else {
        setCardsPerView(4);
      }
    };

    updateCardsPerView();
    window.addEventListener("resize", updateCardsPerView);

    return () => {
      window.removeEventListener("resize", updateCardsPerView);
    };
  }, []);
  useEffect(() => {
    console.log("Cards per view:", cardsPerView);
  }, [cardsPerView]);

  const nextSlide = () => {
    if (currentIndex < cardsData.length - cardsPerView) {
      setCurrentIndex((prev) => prev + 1);
    }
    console.log(currentIndex < cardsData.length - cardsPerView);
  };

  const lenght = cardsData.length - cardsPerView;
  console.log(lenght);

  const prevSlide = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prevIndex) => prevIndex - 1);
    }
  };

  const getStars = (rating) => {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 !== 0;
    const stars = [];
  
    for (let i = 0; i < fullStars; i++) {
      stars.push(<FaStar key={i} />);
    }
  
    if (halfStar) {
      stars.push(<FaStarHalfAlt key="half" />);
    }
  
    while (stars.length < 5) {
      stars.push(<FaRegStar key={stars.length} />);
    }
  
    return stars;
  };
  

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
  
    // Phone number validation (10 digits only)
    const phoneRegex = /^\d{10}$/;
    if (!phoneRegex.test(formData.phoneNumber)) {
      alert("Please enter a valid 10-digit phone number.");
      return;
    }
  
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/public/contact/add`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });
  
      const result = await response.json();
      if (response.ok) {
        alert("Form Submitted Successfully!");
        console.log("Form Submitted Successfully!", formData);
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
  

  
  const truncateDescription = (description, maxLength = 50) => {
    return description.length > maxLength
      ? description.slice(0, maxLength) + "..."
      : description;
  };

  const handleCourseClick = (courseId) => {
    router.push(`/pages/Courses/CoursesDetails/${courseId}`);
  };

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return new Intl.DateTimeFormat('en-GB').format(date); 
  };
  
  return (
    <div className="main">
     
        <div className="mainContainer">
          <div className="home">
            <div className="homeContainer">
              <div className="homeContainerDiv">
                <h2 className="title">{homedata.title}</h2>
                {/* <p className={"subTitle"}>{homedata.subTitle}</p>
                <p className={"shortDescription"}>
                  {homedata.shortDescription}
                </p> */}
                <div className="homeBtn">
                  <button className="btn">Join Now</button>
                </div>
              </div>
            </div>
          </div>

          <div className="homeContent">
            <div className="homeContentContainer">
              <div className="homeCard">
                <div className="homeCardContent">
                  <h2>Scholar</h2>
                  <p className="program1">{cardDatas.program1}</p>
                  <button className="readbtn">
                    <Link href="/pages/Business">Read More</Link>
                  </button>
                </div>
              </div>

              <div className="homeCard">
                <div className="homeCardContent">
                  <h2>Scholar Specialist</h2>
                  <p className="program1">{cardDatas.program2}</p>
                  <button className="readbtn">
                    <Link href="/pages/Business">Read More</Link>
                  </button>
                </div>
              </div>

              <div className="homeCard">
                <div className="homeCardContent">
                  <h2>Overseas Scholar</h2>
                  <p className="program1">{cardDatas.program3}</p>
                  <button className="readbtn">
                    <Link href="/pages/Business">Read More</Link>
                  </button>
                </div>
              </div>

              <div className="card2">
                <p>YOUR ARE WELCOME</p>
                <h2>{cardDatas.buzzTitle}</h2>

                <button className="findbtn">{cardDatas.button} </button>
              </div>
            </div>
          </div>
          <div className="homeWelcome">
            <div className="homeWelcomeContent">
              {/* <h2 className={title}>{sectionData.title}</h2> */}
              {/* <p>{sectionData.shortDescription}</p> */}
              <ul>
                <li>{sectionData.bulletPoint1}</li>
                <li>{sectionData.bulletPoint2}</li>
                <li>{sectionData.bulletPoint3}</li>
                <li>{sectionData.bulletPoint4}</li>
              </ul>
            </div>
            <div className="homeWelcomeContent">
              <img src="/image/video.png" width={300} height={300} />
            </div>
            <div className="homeWelcomeContent">
              {/* <p className={bold}>{sectionData.subTitle}</p> */}
              <p>{sectionData.shortDescription}</p>
            </div>
          </div>
          <div className="homeEducaiton">
            <div className="homeEducaitonContainer">
              <div className="educationContents">
                <div className="educationContent">
                  <p className="educationHead">{sectionEducationData.header}</p>
                  <h2>Why Education Platform is best Solution for Education</h2>
                </div>
                {/* <div className="educationContent center">
                  <p className="educationHPara">
                    {sectionEducationData.shortDescription}
                  </p>
                </div> */}
              </div>

              <div className="educationCards">
                <div className="educationCard">
                  <div className="educationCardContainer">
                    <div className="front">
                      <h2>{sectionEducationData.title1}</h2>
                      <p>{sectionEducationData.title1ShortDescription}</p>
                    </div>
                    <div className="back">
                      <h2>{sectionEducationData.title1}</h2>
                      <p>{sectionEducationData.title1Description}</p>
                    </div>
                  </div>
                </div>

                <div className="educationCard">
                  <div className="educationCardContainer">
                    <div className="front">
                      <h2>{sectionEducationData.title2}</h2>
                      <p>{sectionEducationData.title2ShortDescription}</p>
                    </div>
                    <div className="back">
                      <h2>{sectionEducationData.title2}</h2>
                      <p>{sectionEducationData.title2Description}</p>
                    </div>
                  </div>
                </div>

                <div className="educationCard">
                  <div className="educationCardContainer">
                    <div className="front">
                      <h2>{sectionEducationData.title3}</h2>
                      <p>{sectionEducationData.title3ShortDescription}</p>
                    </div>
                    <div className="back">
                      <h2>{sectionEducationData.title3}</h2>
                      <p>{sectionEducationData.title3Description}</p>
                    </div>
                  </div>
                </div>

                <div className="educationCard">
                  <div className="educationCardContainer">
                    <div className="front">
                      <h2>{sectionEducationData.title4}</h2>
                      <p>{sectionEducationData.title4ShortDescription}</p>
                    </div>
                    <div className="back">
                      <h2>{sectionEducationData.title4}</h2>
                      <p>{sectionEducationData.title4Description}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="course-cards">
            <div className="course-cards-container">
              <div className="course-cards-head">
                <h2>Our Learning Modules</h2>
                <p>
                  Discover new possibilities with our innovative learning
                  modules designed to inspire and engage. Transform your
                  education with hands-on experiences that equip you for the
                  future!
                </p>

                <button
                  className="navButtonprev left"
                  onClick={prevSlide}
                  disabled={currentIndex === 0}
                >
                  <IoIosArrowDropleft />
                </button>

                <button
                  className="navButtonprev right"
                  onClick={nextSlide}
                  disabled={currentIndex === lenght}
                >
                  <IoIosArrowDropright />
                </button>
              </div>
              <div className="c-h">
                <div
                  className="course-cards-lists"
                  style={{
                    transform: `translateX(-${
                      currentIndex * (100 / cardsPerView)
                    }%)`,
                  }}
                >
                  {cardsData.length ? (
                    cardsData.map((card, index) => (
                      <div
                        key={index}
                        className="course-card1"
                        
                      >
                        <div className="cardImage">
                          <img
                            src={card.thumbnailImgUrl || "/image/card.jpeg"}
                            className="image"
                            alt={`${card.title} Thumbnail`}
                            onClick={() => handleCourseClick(card.id)}
                          />
                        </div>
                        <div className="cardText">
                          <h1 className="cardTitle">{card.title}</h1>
                          <p className="cardDescription">
                            {truncateDescription(card.shortDescription, 50)}
                          </p>
                          <div className="cardDuration">
                            <FaFileAlt /> {card.duration}
                          </div>
                          <div className="amount">
                            {card.isPaid ? `₹ ${card.price}` : "Free"}
                            <button className="amtBtn">Add to Cart</button>
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="fallback-message">
                      No courses available at the moment.
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="news">
            <div className="newsBannerHead">
              <div className="margin">
                <h2>UPCOMING EDUCATION NEWS</h2>
                <p>
                  Discover our Top School <br /> Certified Created News
                </p>
              </div>
            </div>
            <div className="newsContainer">
              <div className="newsContents">
                {newsData.map((newsItem, index) => (
                  <div key={index} className="newsContent">
                    <div className="newsImage">
                      <img
                        src={newsItem.imageUrl}
                        alt="news"
                      />
                    </div>

                    <div className="newsText">
                      <div className="textHead">
                        <p>{newsItem.createdByName}</p>
                        <p>{formatDate(newsItem.createdDate)}</p>
                      </div>
                      <div className="textContent">
                        <h2>{newsItem.title}</h2>
                        {/* <p>{newsItem.shortDescription}</p> */}
                        {truncateDescription(newsItem.shortDescription, 50)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="newsAbout">
                <div className="newsAboutHead">
                  <h2>About Education Platform</h2>
                </div>
                <div className="newsAboutContents">
                  <div className="newsAboutContent">
                    <div className="newsAboutContentText">
                      <p>Total Students</p>
                      <h2>{totalData.totalStudent}</h2>
                    </div>
                    <div className="newsAboutContentText">
                      <p>Total Courses</p>
                      <h2>{totalData.totalCourse}</h2>
                    </div>
                    <div className="newsAboutContentText">
                      <p>Total Instructors</p>
                      <h2>{totalData.totalInstructor}</h2>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="homeRegister">
            <div className="homeRegisterContainer">
              <div className="homeRegisterForm">
                <div className="registerFormHead">
                  <h2>Online Registration</h2>
                </div>
                <div className="registerForm">
                  <form onSubmit={handleSubmit}>
                    <div className="formGroup">
                      <label htmlFor="name">Name</label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        maxLength={50}
                        required
                      />
                    </div>

                    <div className="formGroup">
                      <label htmlFor="emailId">Email</label>
                      <input
                        type="email"
                        id="emailId"
                        name="emailId" 
                        value={formData.emailId}
                        onChange={handleChange}
                        maxLength={100}
                        required
                      />
                    </div>

                    <div className="formGroup">
                      <label htmlFor="phoneNumber">Phone Number</label>
                      <input
                        type="text"
                        id="phoneNumber"
                        name="phoneNumber" 
                        value={formData.phoneNumber}
                        onChange={handleChange}
                        maxLength={10}
                        required
                      />
                    </div>

                    <div className="formGroup">
                      <label htmlFor="description">Message</label>
                      <textarea
                        rows={5}
                        id="description" 
                        name="description" 
                        value={formData.description}
                        onChange={handleChange}
                        maxLength={200}
                        required
                      />
                    </div>

                    <div className="formGroup end">
                      <button type="submit">SEND</button>
                    </div>
                  </form>
                </div>
              </div>

              <div className="homeEvents">
                <div className="homeEventsHead">
                  <h2>Our Events</h2>
                </div>
                <div className="homeEventContents">
                  <div className="homeEventContent">
                    {eventData.map((newsItem, index) => (
                      <div key={index} className="homeEventCont">
                        {/* Dynamic Image */}
                        <div className="newsImage">
                          <img
                            src={newsItem.imageUrl}
                            width={110}
                            height={110}
                            alt={newsItem.heading}
                          />
                        </div>

                        <div className="newsText">
                          <div className="textHead">
                            <p>{newsItem.createdByName}</p>
                            <p>
                              {new Intl.DateTimeFormat('en-GB').format(new Date(newsItem.startDate))}
                            </p>

                          </div>
                          <div className="textContent">
                            {/* Dynamic Title */}
                            <h2>{newsItem.heading}</h2>

                            {/* Dynamic Description */}
                            <p>{newsItem.shortDescription}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="homeTestimonials">
            <div className="testimonialsHead">
              <h2>TESTIMONIALS</h2>
              <p>Explore the students experience</p>
            </div>
            <div className="homeTestimonialsContainer">
            {testimonials.slice(0, 3).map((testimonial, index) => (
                <div key={index} className="homeTestimonialsContent">
                  <p className="testQuote">“{testimonial.description}”</p>
                  <img
                    src={testimonial.imageUrl}
                    alt={testimonial.name}
                  />
                  <p className="testName">{testimonial.name}</p>
                  <p className="testRating">{getStars(testimonial.rating)}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="homeAdmission">
            <div className="homeAdmissionContainer">
              <div className="admissionText">
                <h2>Rolling Admissions now open</h2>
                <p>Get in touch with us to discuss it:</p>
                <button>
                  <FaPhone />
                  +91 12345 67890
                </button>
              </div>
              <div className="admissionImg">
                <img src="/image/admission.png" width={200} height={200} />
              </div>
            </div>
          </div>
        </div>
   
      <ScrollToTop />
    </div>
  );
}
