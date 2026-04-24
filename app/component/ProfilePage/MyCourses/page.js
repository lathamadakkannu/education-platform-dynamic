"use client";
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { getCoursesByUserId } from "@/app/services/api";
import Pagination from "@/app/utils/Pagenation/Pagenation";
import { FaFileAlt } from "react-icons/fa";
import "./MyCourses.scss";
import { useRouter } from "next/navigation";
import { CiSearch } from "react-icons/ci";
import Loading from "@/app/pages/Loading/page";

const MyCourses = ({ onNavigate }) => {
  const router = useRouter();

  const isAuthenticated = useSelector(state => state.auth?.isAuthenticated);
  console.log("Redux auth state:", isAuthenticated);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/component/SignIn");
    }
  }, [isAuthenticated, router]);


  const user = useSelector((state) => state.auth?.user || null);

  const userId = user?.id || null;

  const [courses, setCourses] = useState([]);
  const [filteredCourses, setFilteredCourses] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(0);
  const itemsPerPage = 6;

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const data = await getCoursesByUserId(userId);
        setCourses(data);
        setFilteredCourses(data); 
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, [userId]);

  useEffect(() => {
  
    const filtered = courses.filter((course) =>
      course.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredCourses(filtered);
    setCurrentPage(0); 
  }, [searchTerm, courses]);

  const startIndex = currentPage * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedCourses = filteredCourses.slice(startIndex, endIndex);
  const pageCount = Math.ceil(filteredCourses.length / itemsPerPage);

  if (loading) return <div><Loading /></div>;
  if (error) return <p>Error: {error.message}</p>;

  const truncateDescription = (description, maxLength = 50) => {
    return description.length > maxLength
      ? description.slice(0, maxLength) + "..."
      : description;
  };

  return (
    <div className="my-courses">
      <div className="my-courses-container">
        <div className="my-courses-head">
          <h2>Purchased Courses</h2>
        </div>
        <div className="my-courses-filter">
          <div className="search-filter">
            <label>
              <CiSearch />
            </label>
            <input
              type="text"
              placeholder="Search courses..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
        <div className="course-cards-lists">
          {paginatedCourses.length ? (
            paginatedCourses.map((card, index) => (
              <div key={index} className="course-card1">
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
                    {/* <p>s</p> */}
                  
                    <button className="amtBtn" onClick={() => onNavigate("course-details", card.courseId)}>View Details</button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p>No courses match your search.</p>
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

export default MyCourses;
