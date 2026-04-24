import React from "react";
import "./CareerView.scss";
import ApplyForm from "./ApplyForm"; 


async function fetchCareerDetails(careerId) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/public/jobPortal/getOne/${careerId}`, { cache: "no-store" }); 
  if (!res.ok) throw new Error("Failed to fetch career details");
  return res.json();
}

export default async function CareerView({ searchParams }) {
  const careerId = searchParams?.id;

  if (!careerId) {
    return <div className="error">Invalid Career ID</div>;
  }

  let career;
  try {
    career = await fetchCareerDetails(careerId);
  } catch (error) {
    console.error("Error fetching career details:", error);
    return <div className="error">Error loading career details.</div>;
  }

  return (
    <div className="CareerView">
      <div className="careerDescriptionContainer">
        <div className="careerImage">
          <img 
           src={career.imageUrl || DEFAULT_IMAGE}
           alt={career.title}
           />
        </div>

        <div className="descriptionData">
          <div className="descriptionHead">
            <h3>{career.title}</h3>
          </div>
        </div>

        <div className="descriptionContent">
          <p>{career.shortDescription}</p>
        </div>

        <div className="descriptionDetails">
          <p>{career.description}</p>
        </div>
        
      </div>

       <ApplyForm careerId={careerId} />
    </div>
  );
}
