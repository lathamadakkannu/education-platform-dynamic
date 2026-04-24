// app/pages/Courses/CoursesDetails/[courseId]/page.js
import CoursesDetails from "./CoursesDetails";

// Using Static Site Generation (SSG) for Static Params
export async function generateStaticParams() {
  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/public/course/filter`);
    const courses = await response.json();
    return courses.map(course => ({
      courseId: course.id.toString(),
    }));
  } catch (error) {
    console.error("Error fetching course data for static params:", error);
    return [];
  }
}

// Metadata can be pre-generated during build
export async function generateMetadata({ params }) {
  const { courseId } = params;
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/public/course/getOne/${courseId}`
    );
    if (!response.ok) throw new Error("Failed to fetch metadata");

    const courseData = await response.json();
    return {
      title: courseData.title,
      description: courseData.shortDescription || courseData.description,
    };
  } catch (error) {
    console.error("Error generating metadata:", error);
    return {
      title: "Course Not Found",
      description: "The course you are looking for does not exist.",
    };
  }
}

// Page Component (SSG or ISR) - Use Static Site Generation or ISR
export default async function Page({ params }) {
  const { courseId } = params;

  let courseData = null;
  let errorMessage = null;

  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/public/course/getOne/${courseId}`
    );
    if (!response.ok) throw new Error("Failed to load course data");
    courseData = await response.json();
  } catch (error) {
    console.error("Error fetching course data:", error);
    errorMessage = "Failed to load course data.";
  }

  return <CoursesDetails courseData={courseData} errorMessage={errorMessage} />;
}
