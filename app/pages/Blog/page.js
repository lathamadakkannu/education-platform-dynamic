import React from "react";
import "./Blog.scss";
import { VscEye } from "react-icons/vsc";
import ScrollToTop from "@/app/component/ScrollToTop/page";
import Link from "next/link";

// Server-side function to fetch data
async function fetchBlogs() {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/public/blog/getAll`,
      { cache: "no-store" } 
    );
    if (!response.ok) {
      throw new Error("Failed to fetch blogs");
    }
    return response.json();
  } catch (error) {
    console.error("Error fetching blogs:", error);
    return [];
  }
}

export default async function Blog() {
  const blogs = await fetchBlogs(); 

  const truncateDescription = (description, maxLength = 50) => {
    return description.length > maxLength
      ? description.slice(0, maxLength) + "..."
      : description;
  };
  return (
    <div className="blogContainer">
      <div className="articlesContainer">
        <h2>Blog</h2>
        <h4>Recently Added Articles</h4>

        {blogs.length > 0 ? (
          <div className="articleRow">
            {blogs.map((blog) => (
              <Link
                key={blog.id}
                href={`/pages/Blog/BlogView?id=${blog.id}`}
                className="articleClick"
              >
                <div className="articleCol">
                  <div className="articleCard">
                    <div className="articleImg">
                      <img src={blog.imageUrl} alt={blog.title} />
                    </div>
                    <div className="articleDetails">
                      <h1>{blog.title}</h1>
                      <p> {truncateDescription(blog.shortDescription, 50)}</p>
                      <h5>By {blog.createdByName}</h5>
                      <div className="articleIcons">
                        <div className="articleIconsContainer">
                          <p>Last updated on</p>
                          <p>
                            {new Date(blog.createdDate).toLocaleDateString(
                              "en-US",
                              { year: "numeric", month: "short", day: "numeric" }
                            )}
                          </p>
                        </div>
                        <span>
                          <VscEye />
                          {blog.blogViews}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <p>No blogs available</p>
        )}
      </div>
      <ScrollToTop />
    </div>
  );
}
