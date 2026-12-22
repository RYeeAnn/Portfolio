import React, { useState } from 'react';
import './Hero.scss';
import ryan from '../../assets/ryan-cartoon.svg';
import ryanPoked from '../../assets/ryan-cartoon1.svg';

function Hero() {
  const [isPoked, setIsPoked] = useState(false);
  const [currentImage, setCurrentImage] = useState(ryan);
  const [bubbleMessage, setBubbleMessage] = useState("Hey there! I'm Ryan.");

  const handleImageClick = () => {
    if (isPoked) return;
    setIsPoked(true);
    setCurrentImage(ryanPoked);
    setBubbleMessage("Please don't poke me.");
    setTimeout(() => {
      setIsPoked(false);
      setCurrentImage(ryan);
      setBubbleMessage("Hey there! I'm Ryan.");
    }, 2000);
  };

  return (
    <section className="hero" id="hero">
      <div className="hero__container">
        <div className="hero__content">
          <h1 className="hero__name">Ryan Yee</h1>
          <p className="hero__tagline">Software Developer</p>
          <p className="hero__skills">
            TypeScript · React · Node.js · Python · Ruby on Rails · AWS
          </p>
          <div className="hero__cta">
            <a href="#about" className="hero__btn hero__btn--primary">View My Work</a>
            <a href="/contact" className="hero__btn hero__btn--secondary">Let's Connect</a>
          </div>
        </div>

        <div className="hero__visual">
          <div className="hero__avatar">
            <img
              src={currentImage}
              alt="Ryan Yee"
              className={`hero__image ${isPoked ? 'hero__image--poked' : ''}`}
              onClick={handleImageClick}
            />
            <p className="hero__bubble">{bubbleMessage}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
