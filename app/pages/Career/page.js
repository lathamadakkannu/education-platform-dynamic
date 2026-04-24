"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import  "./Career.scss";
import ScrollToTop from "@/app/component/ScrollToTop/page";
import { API_URL } from "@/app/services/useAxiosInstance";
import { FaAngleRight } from "react-icons/fa";
import Link from "next/link";
import Loading from "../Loading/page";

const Career = () => {

  const router = useRouter();
  const [careers, setCareers] = useState([]);
  const DEFAULT_IMAGE = "/image/admission.png";

   
  const truncateDescription = (description, maxLength = 150) => {
    return description.length > maxLength
      ? description.slice(0, maxLength) + "..."
      : description;
  };

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCareers = async () => {
      try {
        setLoading(true);
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/public/jobPortal/getAll`);
        
        const data = await response.json();
        console.log("Fetched Careers Data:", data);
        setCareers(data);
      } catch (error) {
        console.error("Error fetching careers:", error);
      }
      finally {
        setLoading(false);
      }
    };

    fetchCareers();
  }, []);

  
  return (
    <>
    
      {loading ? (
          <Loading />
        ) : (
    
        <div className="careerContainer">
          <div className="careerHead">
            <h2>
              <span>Come</span> Work With Us
            </h2>
            <p>
              We are looking for great people, who love their work, solving problems, and having fun.
            </p>
          </div>
          <div className="careerImg"></div>

          {careers.map((career) => (
            <div className="careerContent" key={career.id}>
              <div className="careerContentImg">
                <img
                  src={career.imageUrl || DEFAULT_IMAGE}
                  alt={career.title}
                />
              </div>

              <div className="careerDetails">
                <h2>{career.title}</h2>
                <h6>{career.shortDescription}</h6>
                {/* <p>{career.description}</p> */}
               <p> {truncateDescription(career.description, 150)}</p>
              </div>

              <div className="careerBtn">
              <Link href={`/pages/Career/CareerView?id=${career.id}`}>

                  {" "}
                  Read More
                  <FaAngleRight style={{ marginRight: "5px" }} />
                </Link>
              </div>
            </div>
          ))}

          <ScrollToTop />
        </div>
      )}
    </>
  );
};

export default Career;
