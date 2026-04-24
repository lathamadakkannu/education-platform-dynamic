"use client";
import React, { useState, useEffect } from "react";
import "./About.scss";
import { PiCertificateBold } from "react-icons/pi";
import { FaPeopleLine, FaSquarePhone } from "react-icons/fa6";
import { IoIosArrowForward } from "react-icons/io";
import ScrollToTop from "@/app/component/ScrollToTop/page";
import Loading from "../Loading/page";
import OurTeam from "@/app/component/OurTeam/OurTeam";
import { FaCheck } from "react-icons/fa";

// Function to fetch data with revalidation for ISR
const fetchData = async (endpoint) => {
  const Id = 1;
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/public/${endpoint}/getOne/${Id}`,
    {
      next: { revalidate: 60 }, 
    }
  );
  if (!res.ok) throw new Error(`Failed to fetch ${endpoint}`);
  return res.json();
};

export default function About() {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState({
    aboutData: null,
    aboutDetails: null,
    aboutFunction: null,
    aboutLearner: null,
    aboutPlatform: null,
  });
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAllData = async () => {
      try {
        // Fetch all data in parallel
        const [
          aboutData,
          aboutDetails,
          aboutFunction,
          aboutLearner,
          aboutPlatform,
        ] = await Promise.all([
          fetchData("aboutPageSection1"),
          fetchData("aboutPageSection2"),
          fetchData("aboutPageSection3"),
          fetchData("aboutPageSection4"),
          fetchData("aboutPageSection5"),
        ]);
        setData({
          aboutData,
          aboutDetails,
          aboutFunction,
          aboutLearner,
          aboutPlatform,
        });
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchAllData();
  }, []);

  if (loading) {
    return <Loading />; 
  }

  if (error) {
    return (
      <div className="error">
        <h1>Failed to Load About Page</h1>
        <p>{error}</p>
      </div>
    );
  }

  const {
    aboutData,
    aboutDetails,
    aboutFunction,
    aboutLearner,
    aboutPlatform,
  } = data;

  return (
    <>
      <div className="about">
        <div className="aboutContainer">
          <div className="aboutImg">
            <img
              src="/image/about.png"
              alt="about image"
              width={500}
              height={500}
            />
          </div>

          <div className="aboutContent">
            <h3 className="title">{aboutData.title}</h3>
            <p className="subTitle">{aboutData.subTitle}</p>
            <p className="shortDescription">
              {aboutData.shortDescription}
            </p>

            <div className="aboutDetails">
              <div className="aboutCompany">
                <div className="icon">
                  <PiCertificateBold />
                </div>
                <div className="info">
                  <h4>Certified Company</h4>
                  <p>Best Provide Skill Services</p>
                </div>
              </div>

              <div className="aboutTeam">
                <div className="icon">
                  <FaPeopleLine />
                </div>
                <div className="info">
                  <h4>Expert Team</h4>
                  <p>100% Expert Team</p>
                </div>
              </div>
            </div>

            <div className="aboutDetails">
              <div className="aboutBtn">
                <button>
                  Explore More
                  <IoIosArrowForward style={{ marginLeft: "8px" }} />
                </button>
              </div>

              <div className="aboutContact">
                <div className="icon">
                  <FaSquarePhone />
                </div>
                <div className="info">
                  <h4>Call Us On:</h4>
                  <p>+91 12345 67890</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="aboutDetailContainer">
          <div className="platformContainer">
            <h3>Welcome to Education Platform</h3>
            <p>{aboutDetails.description}</p>
          </div>

          <div className="missionVisionContainer">
            <div className="mission">
              <h3>Our Mission</h3>
              <p>{aboutDetails.ourMission}</p>
            </div>

            <div className="vision">
              <h3>Our Vision</h3>
              <p>{aboutDetails.ourVision}</p>
            </div>
          </div>
        </div>

        <div className="approachContainer">
          <div className="approachImg">
            <img src="/image/about2.png" alt="about image" />
          </div>
          <div className="approachDetails">
            <h3>{aboutFunction.title}</h3>
            <p>{aboutFunction.description}</p>
          </div>
        </div>

        <div className="functionContainer">
          <div className="functionContents">
            <div className="functionDetails">
              <h3>{aboutLearner.title1}</h3>
              <p>{aboutLearner.title1Description}.</p>
            </div>
            <div className="functionDetails">
              <h3>{aboutLearner.title2}</h3>
              <p>{aboutLearner.title2Description}.</p>
            </div>
            <div className="functionDetails">
              <h3>{aboutLearner.title3}</h3>
              <p>{aboutLearner.title3Description}.</p>
            </div>
            <div className="functionDetails">
              <h3>{aboutLearner.title4}</h3>
              <p>{aboutLearner.title4Description}.</p>
            </div>
          </div>
          <div className="functionImg">
            <img src="/image/about3.png" alt="about image" />
          </div>
        </div>

        <div className="capabilityContainer">
          <h2>{aboutPlatform.title}</h2>
          <div className="capabilityContent">
            <div className="tickIcon">
              <FaCheck />
            </div>
            <div className="capabilityDetails">
              <h3>{aboutPlatform.title1}</h3>
              <p>{aboutPlatform.title1Description}</p>
            </div>
            <div className="tickIcon">
              <FaCheck />
            </div>
            <div className="capabilityDetails">
              <h3>{aboutPlatform.title2}</h3>
              <p>{aboutPlatform.title2Description}</p>
            </div>
          </div>

          <div className="capabilityContent">
            <div className="tickIcon">
              <FaCheck />
            </div>
            <div className="capabilityDetails">
              <h3>{aboutPlatform.title3}</h3>
              <p>{aboutPlatform.title3Description}</p>
            </div>
            <div className="tickIcon">
              <FaCheck />
            </div>
            <div className="capabilityDetails">
              <h3>{aboutPlatform.title4}</h3>
              <p>{aboutPlatform.title4Description}</p>
            </div>
          </div>
        </div>
        <OurTeam />
      </div>
      <ScrollToTop />
    </>
  );
}
