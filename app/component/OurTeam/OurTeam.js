"use client"; 

import React, { useState, useEffect } from 'react';
import './OurTeam.scss';
import { AiOutlineLeft, AiOutlineRight } from 'react-icons/ai';


const OurTeam = () => {
    const cards = [
        { img: '/image/imgslide1.png', name: 'Elisa Peter', detail: 'Web Designer' },
        { img: '/image/imgslide2.png', name: 'Andrus', detail: 'Software Engineer' },
        { img: '/image/imgslide3.png', name: 'Elson Peter', detail: 'Web Designer' },
        { img: '/image/imgslide4.png', name: 'Lisa David', detail: 'Java Trainer' },
        { img: '/image/imgslide1.png', name: 'Elisa Peter', detail: 'Web Designer' },
      ];
    
      const [currentIndex, setCurrentIndex] = useState(0);
      const [cardsPerView, setCardsPerView] = useState(4); 
    
      
      const getCardsPerView = () => {
        if (typeof window !== 'undefined') {
          if (window.innerWidth < 600) return 1;
          if (window.innerWidth < 1024) return 2;
          return 4;
        }
        return 4; 
      };
      const handleResize = () => {
        const newCardsPerView = getCardsPerView();
        setCardsPerView(newCardsPerView);
    
        if (currentIndex >= cards.length - newCardsPerView) {
          setCurrentIndex(cards.length - newCardsPerView);
        }
      };
    
      useEffect(() => {
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
      }, [currentIndex]);
    
      const nextSlide = () => {
        if (currentIndex < cards.length - cardsPerView) {
          setCurrentIndex((prevIndex) => prevIndex + 1);
        }
      };
    
      const prevSlide = () => {
        if (currentIndex > 0) {
          setCurrentIndex((prevIndex) => prevIndex - 1);
        }
      };
  return (
   <>
     <div className={"teamContainer"}>
        <h2>See Our Skilled Expert <span>Team</span></h2>
        <p>TEAM MEMBERS</p>

        <div className={"imageSliders"}>
          <div className={"cardSliderContainer"}>
            <button 
              className={"navButton"} 
              onClick={prevSlide} 
              disabled={currentIndex === 0}
            >
              <AiOutlineLeft />
            </button>
            
            <div className={"cardslider"}>
              <div className={"cardWrapper"} 
                  style={{ transform: `translateX(-${currentIndex * (100 / cardsPerView)}%)` }}>
                {cards.map((card, index) => (
                  <div key={index} className={"cardItem"}>
                    <img src={card.img} alt="Card" className={"cardImages"} />
                    <div className={"teamDetails"}>
                      <h4>{card.name}</h4>
                      <p>{card.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button 
              className={"navButton"} 
              onClick={nextSlide} 
              disabled={currentIndex >= cards.length - cardsPerView}
            >
              <AiOutlineRight />
            </button>
          </div>
        </div>
      </div>
   </>
  )
}

export default OurTeam;
