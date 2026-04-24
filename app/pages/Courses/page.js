"use client";

import React, { useEffect, useState } from "react";
import "./Courses.scss";
import { IoIosArrowDown, IoIosArrowUp } from "react-icons/io";
import { useRouter } from "next/navigation";
import { FaFileAlt, FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";
import ScrollToTop from "@/app/component/ScrollToTop/page";
import Loading from "../Loading/page";
import { MdOutlineCancel } from "react-icons/md";
import axios from 'axios';
import { IoCloseCircleOutline } from "react-icons/io5";
import { useDispatch, useSelector } from "react-redux";
import AddToCartButton from "@/app/component/AddCart/AddToCartButton";
import { setSearchData } from "@/app/redux/slice/searchSlice";
import Pagination from "@/app/utils/Pagenation/Pagenation";
import { API_URL } from "../../services/api";


const Courses = () => {  
  const dispatch = useDispatch();
  const searchTerms = useSelector((state) => state.search.searchData);
  const [currentPage, setCurrentPage] = useState(0);
  const itemsPerPage = 6;
  const [isFilterVisible, setIsFilterVisible] = useState(true);
  const [categories, setCategories] = useState([]);
  const [courseLevels, setCourseLevels] = useState([]);
  const [filteredCourses, setFilteredCourses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [openDropdown, setOpenDropdown] = useState("category");
  const [searchTerm, setSearchTerm] = useState("");

  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedLevels, setSelectedLevels] = useState([]);
  const [selectedLanguages, setSelectedLanguages] = useState([]);
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");


  const router = useRouter();

  const handleCourseClick = (courseId) => {
    router.push(`/pages/Courses/CoursesDetails/${courseId}`);
  };

  const toggleDropdown = (dropdownName) => {
    setOpenDropdown((prev) => (prev === dropdownName ? null : dropdownName));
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

  const fetchCategories = async () => {
    try {
      const res = await axios.get(`${API_URL}/api/public/categories/getAll`);
      setCategories(res.data);
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  const fetchCourseLevels = async () => {
    try {
      const res = await axios.get(`${API_URL}/api/public/courseLevel/getAll`);
      setCourseLevels(res.data);
    } catch (error) {
      console.error("Error fetching course levels:", error);
    }
  };


  const fetchFilteredCourses = async (filters = {}) => {
    console.log(filters);
  
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/api/public/course/filter`, {
        params: {
          search: filters.search || "",
          courseLevelIds: filters.courseLevelIds.length > 0 ? filters.courseLevelIds : [], 
          languages: filters.languages.length > 0 ? filters.languages : [],
          categoryIds: filters.categoryIds.length > 0 ? filters.categoryIds : [],
          minPrice: filters.minPrice !== undefined ? filters.minPrice : undefined,
          maxPrice: filters.maxPrice !== undefined ? filters.maxPrice : undefined,
        },
        paramsSerializer: (params) => {
          // Custom serialization
          const queryString = Object.keys(params)
            .map((key) => {
              if (Array.isArray(params[key])) {
                return params[key].map((val) => `${key}=${encodeURIComponent(val)}`).join("&");
              }
              if (params[key] !== undefined && params[key] !== "") {
                return `${key}=${encodeURIComponent(params[key])}`;
              }
              return null;
            })
            .filter(Boolean)
            .join("&");
          return queryString;
        },
      });
  
      setFilteredCourses(response.data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching courses:", error);
      setLoading(false);
      alert("Failed to load courses. Please try again later.");
    }
  };
  
  useEffect(() => {
    fetchCategories();
    fetchCourseLevels();
    const filters = {
      search:searchTerms,
      courseLevelIds: [],
      languages: [],
      categoryIds:[],
      minPrice: "",
      maxPrice: "",
    };
    fetchFilteredCourses(filters);
  }, []);
  
  const handleApplyFilters = async () => {
    const filters = {
      search: searchTerm || "",
      courseLevelIds: selectedLevels.length > 0 ? selectedLevels : [],
      languages: selectedLanguages.length > 0 ? selectedLanguages : [],
      categoryIds: selectedCategories.length > 0 ? selectedCategories : [],
      minPrice: minPrice !== undefined ? minPrice : undefined,
      maxPrice: maxPrice !== undefined ? maxPrice : undefined,
    };
  
    try {
      await fetchFilteredCourses(filters);
    } catch (error) {
      console.error("Error applying filters:", error);
    }
  };

  useEffect(() => {
    setSearchTerm(searchTerms);
    console.log(searchTerms);
    console.log("start");
  }, [searchTerms]);
  useEffect(() => {
    handleApplyFilters();
}, [searchTerm]);

  
  const handleCheckboxChange = (setSelectedState, currentValue) => {
    setSelectedState((prevSelected) =>
      prevSelected.includes(currentValue)
        ? prevSelected.filter((value) => value !== currentValue)
        : [...prevSelected, currentValue]
    );
  };

  const clearFilter = (filterType, value) => {
    switch (filterType) {
      case "category":
        setSelectedCategories(prev => prev.filter(item => item !== value));
        break;
      case "level":
        setSelectedLevels(prev => prev.filter(item => item !== value));
        break;
      case "language":
        setSelectedLanguages(prev => prev.filter(item => item !== value));
        break;
      case "price":
        setMinPrice("");
        setMaxPrice("");
        break;
      default:
        break;
    }
    handleApplyFilters();
  };
  
  
  const clearAllFilters = () => {
    dispatch(setSearchData(""));
    setSelectedCategories([]);
    setSearchTerm("");
    setSelectedLevels([]);
    setSelectedLanguages([]);
    setMinPrice("");
    setMaxPrice("");
    const filters = {
      search:"",
      courseLevelIds: [],
      languages: [],
      categoryIds:[],
      minPrice: "",
      maxPrice: "",
    };
    fetchFilteredCourses(filters);
  };


  const formatDuration = (duration) => {
    const [minutes, seconds] = duration.split(":").map(Number); 
    const totalMinutes = minutes + seconds / 60; // Convert total time into minutes
    
    const hours = Math.floor(totalMinutes / 60);  // Calculate hours
    const remainingMinutes = Math.floor(totalMinutes % 60); 
  
    // Return formatted string without "0 hours" if hours is 0
    if (hours === 0) {
      return `${remainingMinutes} mins`;
    }
  
    return `${hours} hrs ${remainingMinutes} mins`;
  };
  
  const truncateDescription = (description, maxLength = 50) => {
    return description.length > maxLength ? description.slice(0, maxLength) + '...' : description;
  };

  const defaultImage = '/image/coures1.jpeg';
  const startIndex = currentPage * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedCourses = filteredCourses.slice(startIndex, endIndex);
  const pageCount = Math.ceil(filteredCourses.length / itemsPerPage);

  return (
    <div className="courses">
      {loading ? (
        <Loading />
      ) : (
        <div className="coursesContainer">

          <div className="coursesContent">
            <div className={`coursesFilter ${isFilterVisible ? "visible" : "hidden"}`}>

              <div className="fiterHead">
                <h2>Filter</h2>
               
                <IoCloseCircleOutline 
                  onClick={() => setIsFilterVisible(!isFilterVisible)} 
                  className={`filterCloseIcon ${isFilterVisible ? "visible" : "hidden"}`}
                />

              </div>

              <div className="filterGroup">

                <div className="filterItem">
                  <div className="dropdownHeader" onClick={() => toggleDropdown("category")}>
                    <label>Category</label>
                    {openDropdown === "category" ? <IoIosArrowUp className="arrowIcon" /> : <IoIosArrowDown className="arrowIcon" />}
                  </div>
                  {openDropdown === "category" && (
                    <ul className="dropdownList">
                      {categories.map((category) => (
                        <li key={category.id} className="dropdownItem">
                          <input
                            type="checkbox"
                            checked={selectedCategories.includes(category.id)}
                            onChange={() => handleCheckboxChange(setSelectedCategories, category.id)}
                          />
                          {category.name}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="filterItem">
                  <div className="dropdownHeader" onClick={() => toggleDropdown("level")}>
                    <label>Course Level</label>
                    {openDropdown === "level" ? <IoIosArrowUp className="arrowIcon" /> : <IoIosArrowDown className="arrowIcon" />}
                  </div>
                  {openDropdown === "level" && (
                    <ul className="dropdownList">
                      {courseLevels.map((level) => (
                        <li key={level.id} className="dropdownItem">
                          <input
                            type="checkbox"
                            checked={selectedLevels.includes(level.id)}
                            onChange={() => handleCheckboxChange(setSelectedLevels, level.id)}
                          />
                          {level.courseLevel}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="filterItem">
                  <div className="dropdownHeader" onClick={() => toggleDropdown("language")}>
                    <label>Language</label>
                    {openDropdown === "language" ? <IoIosArrowUp className="arrowIcon" /> : <IoIosArrowDown className="arrowIcon" />}
                  </div>
                  {openDropdown === "language" && (
                    <ul className="dropdownList">
                      {["English", "Tamil", "Malayalam"].map((language) => (
                        <li key={language} className="dropdownItem">
                          <input
                            type="checkbox"
                            checked={selectedLanguages.includes(language)}
                   
                            onChange={() => handleCheckboxChange(setSelectedLanguages, language)}
                          />
                          {language}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="filterItem">
                  <div className="dropdownHeader">
                    <label>Price Range</label>
                  </div>
                  <div className="priceRange">
                    <input
                      type="number"
                      placeholder="Min Price"
                      value={minPrice}
                      onChange={(e) => setMinPrice(e.target.value)}
                      className="priceInput"
                    />
                    <input
                      type="number"
                      placeholder="Max Price"
                      value={maxPrice}
                      onChange={(e) => setMaxPrice(e.target.value)}
                      className="priceInput"
                    />
                  </div>
                </div>

              </div>
              <div className="filterBtns">
                <button onClick={clearAllFilters} className="btnCancel">Clear</button>
                <button onClick={handleApplyFilters} className="btn">Apply</button>
              </div>
            </div>

            <div className={`coursesCards ${isFilterVisible ? "visible" : "hidden"}`}>

              <div className="coursesHead">
                <h2>
                  Explore <span>courses we </span> think <br /> you'll be interested in.
                </h2>
                <button
                  className="toggleButton"
                  onClick={() => setIsFilterVisible(!isFilterVisible)}
                >
                  {isFilterVisible ? "Hide Filter" : "Show Filter"}
                </button>
              </div>

              <div className="coursesCardsHead">
                <p>Showing {filteredCourses.length} total results</p>
              </div>
              {(selectedCategories.length > 0 || selectedLevels.length > 0 || selectedLanguages.length > 0 || minPrice || maxPrice) && (
                <button className="clearAllButton" onClick={clearAllFilters}>
                  Clear All
                </button>
              )}

              {(selectedCategories.length > 0 || selectedLevels.length > 0 || selectedLanguages.length > 0 || minPrice || maxPrice) && (
                <div className="selectedFilters">

                  {selectedCategories.map((id) => (
                    <span key={id} className="filterChip">
                      Category: {categories.find((cat) => cat.id === id)?.name}
                      <button onClick={() => clearFilter("category", id)}><MdOutlineCancel /></button>
                    </span>
                  ))}
                  {selectedLevels.map((id) => (
                    <span key={id} className="filterChip">
                      Level: {courseLevels.find((level) => level.id === id)?.courseLevel}
                      <button onClick={() => clearFilter("level", id)}><MdOutlineCancel /></button>
                    </span>
                  ))}
                  {selectedLanguages.map((language) => (
                    <span key={language} className="filterChip">
                      Language: {language}
                      <button onClick={() => clearFilter("language", language)}><MdOutlineCancel /></button>
                    </span>
                  ))}
                  {(minPrice || maxPrice) && (
                    <span className="filterChip">
                      Price: {minPrice} - {maxPrice}
                      <button onClick={() => clearFilter("price")}><MdOutlineCancel /></button>
                    </span>
                  )}
                </div>
              )}
              <>

              <div className="coursesCardsContent">
                {paginatedCourses.map((card, index) => (
                  <div
                    key={index}
                    className="cardItem"
                    onClick={() => handleCourseClick(card.id)}
                  >
                    <div className="cardImage">
                    <img 
                        src={card?.thumbnailImgUrl && card?.thumbnailImgUrl !== "No Image" ? card.thumbnailImgUrl : defaultImage}
                        alt={card?.title || "Course Thumbnail"}
                        className="image"
                      />

                    </div>
                    <div className="cardText">
                      <div className="cardRating">{getStars(4.5)}</div>

                      <h1 className="cardTitle">{card.title}</h1>
                      <p className="cardDescription">{truncateDescription(card.shortDescription, 50)}</p>
                      <div className="cardDuration">
                        <FaFileAlt />{formatDuration(card.duration)} 
                        {/* | Level: {card.courseLevelId} */}
                      </div>
                      <p className="amount">
                        {card.isPaid ? `₹ ${card.price}` : "Free"}
                       
                        <AddToCartButton courseId={card.id} />
                      </p>

                    </div>


                  </div>
                ))}


              </div>
              
              <Pagination
              currentPage={currentPage}
              pageCount={pageCount}
              setCurrentPage={setCurrentPage}
            />
              </>
            </div>


          </div>

          <ScrollToTop />
        </div>
      )}
    </div>

  );
};

export default Courses;
