import "./BlogView.scss";
import Link from "next/link";

// Fetch blog data
async function fetchBlog(id) {
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/public/blog/getOne/${id}`, {
    cache: "no-store",
  });
  if (!response.ok) {
    throw new Error("Failed to fetch blog details");
  }
  return response.json();
}

async function fetchRelatedBlogs(id) {
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/public/blog/getThreeBlogs?blogId=${id}`, {
    cache: "no-store",
  });
  if (!response.ok) {
    console.error("Failed to fetch related blogs");
    return [];
  }
  return response.json();
}

// Generate Metadata for SEO
export async function generateMetadata({ searchParams }) {
  const { id } = searchParams;

  try {
    const blog = await fetchBlog(id);
    return {
      title: blog.title || "Blog Post",
      description: blog.shortDescription || "Explore our latest blog post.",
   
    };
  } catch (error) {
    console.error("Error generating metadata:", error);
    return {
      title: "Blog Not Found",
      description: "The blog you are looking for does not exist.",
    };
  }
}

export default async function BlogView({ searchParams }) {
  const { id } = searchParams;
  let blog = null;
  let relatedBlogs = [];
  let errorMessage = null;

  try {
    blog = await fetchBlog(id);
    relatedBlogs = await fetchRelatedBlogs(id);
  } catch (error) {
    console.error("Error fetching blog data:", error);
    errorMessage = "Failed to load blog data.";
  }

  const defaultImage = "/image/coures1.jpeg";

  const truncateDescription = (description, maxLength = 100) => {
    return description.length > maxLength
      ? description.slice(0, maxLength) + "..."
      : description;
  };


  return (
    <div className="principleContainer">
      {errorMessage ? (
        <p>{errorMessage}</p>
      ) : (
        <>
          <div className="blogImg">

            {/* <img  style={{
              backgroundImage: `url(${blog?.imageUrl || defaultImage})`,
            }}/> */}

              <img 
                src={blog?.imageUrl || defaultImage}
                alt={blog?.title || "Blog Image"}
              />

          </div>
          <div className="principleDetails">
            <h1>{blog.title}</h1>
            <div className="principleRating">
              {/* <h4>
                <span></span>4.8
              </h4> */}
              <p>
                {new Date(blog.createdDate).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })}
              </p>
              <p>
              {blog.createdByName}
              </p>

            </div>
          </div>
          <div className="principleContent">
            <p>
              <span>{blog.shortDescription}</span>
            </p>
            <div
              dangerouslySetInnerHTML={{ __html: blog.description }}
              className="blogDescription"
            />
          </div>

      
          {/* Related Blogs Section */}
          {relatedBlogs.length > 0 && (
                <div className="relatedBlogs">
                 <h2>Related Blogs</h2>
                  <div className="relatedBlogsContainer">
                    {relatedBlogs.map((related) => (
                      <Link
                        key={related.id}
                        href={`/pages/Blog/BlogView?id=${related.id}`}
                        className="articleClick"
                      >
                        <div key={related.id} className="relatedBlogCard">
                          {/* <a href={`/blog/${related.id}`}> */}
                            <div
                              className="relatedBlogImg">
                                <img 
                                  src={related.imageUrl || defaultImage}
                                  alt={related.title || "Blog Image"}
                                />
                              </div>
           
                            <h3>{related.title}</h3>
                    
                            <p>{truncateDescription(related.description, 100)}</p>
                            <p>{related.shortDescriptionDescription}</p>
                          {/* </a> */}
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
          )}


        </>
      )}
    </div>
  );
}
