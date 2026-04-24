"use client";
import { IoIosArrowDropright } from "react-icons/io";
import { IoIosArrowDropleft } from "react-icons/io";
import React, { useState, useEffect } from "react";
import "./RelatedCourses.scss";
import { FaFileAlt } from "react-icons/fa";
import { useRouter } from "next/navigation";
import AddToCartButton from "@/app/component/AddCart/AddToCartButton";

function RelatedCourses({ categoryId, courseId }) {
  console.log(categoryId, courseId);

  const [relatedCourses, setRelatedCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  console.log(relatedCourses);
  const router = useRouter();

  useEffect(() => {
    const fetchRelatedCourses = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/public/course/relatedCourses?categoryId=${categoryId}&courseId=${courseId}`,
          { headers: { accept: "*/*" } }
        );

        if (!response.ok) {
          throw new Error(
            `Failed to fetch related courses: ${response.statusText}`
          );
        }

        const data = await response.json();
        setRelatedCourses(data); // Assuming API returns an array of courses
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchRelatedCourses();
  }, [categoryId, courseId]);
  const handleCourseClick = (courseId) => {
    router.push(`/pages/Courses/CoursesDetails/${courseId}`);
  };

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
    if (currentIndex < relatedCourses.length - cardsPerView) {
      setCurrentIndex((prev) => prev + 1);
    }
    console.log(currentIndex < relatedCourses.length - cardsPerView);
  };

  const lenght = relatedCourses.length - cardsPerView;
  console.log(lenght);

  const prevSlide = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prevIndex) => prevIndex - 1);
    }
  };


  const truncateDescription = (description, maxLength = 50) => {
    return description.length > maxLength
      ? description.slice(0, maxLength) + "..."
      : description;
  };

  
  if (loading) return <p>Loading related courses...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <>
      <div className="course-cards">
        <div className="course-cards-container">
        
          
          <div className="course-cards-head">
          <h1 className="t-start">Related Courses</h1>
            <button
              className={"navButtonprev left"}
              onClick={prevSlide}
              disabled={currentIndex === 0}
            >
              <IoIosArrowDropleft />
            </button>

            <button
              className={"navButtonprev right"}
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
              {relatedCourses.length ? (
                relatedCourses.map((card, index) => (
                  <div
                    key={index}
                    className="course-card1"
                    onClick={() => handleCourseClick(card.id)}
                  >
                    <div className="cardImage">
                      <img
                        src={card.thumbnailImgUrl || "/image/card.jpeg"}
                        className="image"
                        alt={`${card.title} Thumbnail`}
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
                        <AddToCartButton courseId={card.id}/>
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
    </>
  );
}

export default RelatedCourses;
