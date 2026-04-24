<div className="mainCard">
  
  <div className="cardContainer">

    <div className="cardSlider">
      <div className="cardSilderHead">
        <h2>Our Learning Modules</h2>
        <p>
          Discover new possibilities with our Innovative Learning
          Modules designed to inspire and engage. Transform your
          education with hands-on experiences that equip you for the
          future!
        </p>
      </div>
      
      <div
        className="cardWrapper">
        {cardsData.map((course, index) => (
          <div
            key={index}
            className="cardItem"
            onClick={() => handleCourseClick(course.id)}
          >
            <a href="#cardlink" className="cardLink">
              <img
                src="/image/img1.jpg"
                width={300}
                height={200}
                className="cardImage"
              />
              <div className="sliderCard">
                <div className="stars">
                  {getStars(course.rating)}
                </div>
                <h2 className="cardTitle">{course.title}</h2>
              </div>
              <div className="cardDoc">
                <p>
                  <FaFileAlt />
                  View Details
                </p>
                <p>
                  <FaChartLine />
                  {course.courseLevel}
                </p>
              </div>
              <div className="line"></div>
              <div className="amount">
                {course.isPaid && (
                  <p>
                    <strong>Price:</strong> ${course.price}
                  </p>
                )}
                <button className="amtBtn">Add to Cart</button>
              </div>
            </a>
          </div>
        ))}
      </div>
    </div>

    <button
      className="navButtonprev"
      onClick={nextSlide}
      disabled={currentIndex >= cards.length - cardsPerView}
    >
      <AiOutlineRight />
    </button>
  </div>

  <div className="cardBtn">
    <button className="btnCoures">
      <Link href="/pages/Courses">All Courses</Link>
    </button>
  </div>

</div>
