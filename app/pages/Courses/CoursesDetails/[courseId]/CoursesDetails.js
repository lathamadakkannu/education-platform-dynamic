
import "./CoursesDetails.scss";
import Link from "next/link";
import { FaShare } from "react-icons/fa";
import ScrollToTop from "@/app/component/ScrollToTop/page";
import TabComponent from "./TabComponent ";
import Image from "next/image";
import AddToCartButton from "@/app/component/AddCart/AddToCartButton";
import RelatedCourses from "@/app/pages/RelatedCourses/page";
import BuyNowButton from "@/app/component/BuyNow/BuyNowButton";


export default function CoursesDetails({ courseData, errorMessage }) {
  console.log("Course Data:", courseData);
  
    if (errorMessage) {
    return <div>{errorMessage}</div>;
  }

const defaultImage = '/image/coures1.jpeg';

  return (
    <>
      <div className="coursesDetails">
        <div className="coursesDetailsBanner">
        <img 
          src={courseData?.imageUrl || defaultImage}
          alt={courseData?.title || "Course Image"}
        />

          {/* <Image 
            src={courseData?.imageUrl || defaultImage}
            alt={courseData?.title || "Course Image"}
            width={1000}
            height={200}
            priority
            unoptimized={courseData?.imageUrl?.startsWith("http") ? false : true}
          /> */}


        </div>
        <div className="coursesDetailsContainer">
          <div className="coursesDetailsContents">
            <div className="coursesDetailsHead">
                <p className="couresCat">{courseData?.categoryName}</p>
                <h2>{courseData?.title}</h2>
                <p>{courseData?.shortDescription}</p>


            </div>
            <div className="coursesDetailsContent">
              {/* Course description */}
            </div>
            <div className="coursesDetailsBtn">                
                <BuyNowButton courseId={courseData?.id}/>
            </div>
          </div>

          <div className="coursesDetailsCard">

            <img 
              src={courseData?.imageUrl || defaultImage}
              alt={courseData?.title || "Course Image"}
            />

            <div className="cardInfo">
                
                <p className="cardInfo1">{courseData?.isPaid ? "Paid" : "Free"}</p>
                <p className="cardInfo2">
                    {courseData?.isPaid ? `$${courseData?.price}` : "Free"}
                </p>
            </div>

            <div className="infoBtns">
              
              <AddToCartButton courseId={courseData?.id}/>

              {/* <button>
                <FaRegHeart />
                Add Watchlist
              </button> */}
            </div>
            <div className="shortInfo">
              <h2>Short Info</h2>
              <div className="shortInfoContents">
                <div className="shortInfoContainer">
                  <div className="shortInfoContent">
                    <div className="shortInfoTitle">
                        <p>Enrolledsss </p>
                        <p>:</p>
                    </div>
                  
                    <p>{courseData?.totalBuyers === 0 ? "New Course" : courseData?.totalBuyers}</p>

                  </div>
                  <div className="shortInfoContent">
                    <div className="shortInfoTitle">
                        <p>Duration </p>
                        <p>:</p>
                    </div>
                    <p>{courseData?.duration}</p>
                  </div>
                  <div className="shortInfoContent">
                    
                    <div className="shortInfoTitle">
                        <p>Level </p>
                        <p>:</p>
                    </div>
                    <p>{courseData?.courseLevelName}</p>
                  </div>
                  <div className="shortInfoContent">
                    
                    <div className="shortInfoTitle">
                        <p>Chapters </p>
                        <p>:</p>
                    </div>
                    <p>{courseData?.totalLessons}</p>
                  </div>
                  <div className="shortInfoContent">
                    <div className="shortInfoTitle">
                        <p>Language </p>
                        <p>:</p>
                    </div>
                    <p>{courseData?.language}</p>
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
          <TabComponent courseData={courseData} /> 
          {/* Additional course content and related courses */}
        </div>
        <RelatedCourses categoryId={courseData?.categoryId} courseId={courseData?.id} />

      </div>

      <ScrollToTop />
    </>
  );
}


