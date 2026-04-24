"use client";

import { useEffect, useState } from "react";
import HomePage from "./HomePage";
import Loading from "../Loading/page";

export default function Home() {
  const [data, setData] = useState({
    initialCourses: [],
    homeData: {},
    cardData: {},
    sectionData: {},
    sectionEducationData: {},
    eventData: [],
    totalData: {},
    newsData: [],
    testimonials: [],
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchHomeData() {
      try {
        const baseUrl = process.env.NEXT_PUBLIC_API_URL;

        console.log(`Fetching Home Data at: ${new Date().toISOString()}`);

        const [
          coursesRes,
          homeRes,
          cardRes,
          sectionRes,
          educationRes,
          eventsRes,
          totalRes,
          newsRes,
          testimonialsRes,
        ] = await Promise.all([
          fetch(`${baseUrl}/api/public/course/getAll`).then((res) => res.json()),
          fetch(`${baseUrl}/api/public/homePageSection1/getOne/1`).then((res) => res.json()),
          fetch(`${baseUrl}/api/public/homePageSection2/getOne/1`).then((res) => res.json()),
          fetch(`${baseUrl}/api/public/homePageSection3/getOne/1`).then((res) => res.json()),
          fetch(`${baseUrl}/api/public/homePageSection4/getOne/1`).then((res) => res.json()),
          fetch(`${baseUrl}/api/public/event/getUpcomingEvents`).then((res) => res.json()),
          fetch(`${baseUrl}/api/public/student/total/courseInstructorStudent`).then((res) => res.json()),
          fetch(`${baseUrl}/api/public/blog/getThreeBlogs?blogId=1`).then((res) => res.json()),
          fetch(`${baseUrl}/api/public/testimonial/getAll`).then((res) => res.json()),
        ]);

        setData({
          initialCourses: coursesRes,
          homeData: homeRes,
          cardData: cardRes,
          sectionData: sectionRes,
          sectionEducationData: educationRes,
          eventData: eventsRes,
          totalData: totalRes,
          newsData: newsRes,
          testimonials: testimonialsRes,
        });
      } catch (error) {
        console.error("Error fetching data for Home:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchHomeData();
  }, []);

  if (loading) {
    return <Loading/>; 
  }

  return <HomePage data={data} />;
}
