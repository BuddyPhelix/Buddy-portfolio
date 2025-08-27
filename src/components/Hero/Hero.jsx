import React from 'react';
import './Hero.css';
import profile_img from '../../assets/profile_img.png';
import AnchorLink from 'react-anchor-link-smooth-scroll';

const Hero = () => {
  return (
    <div id='home' className='hero'>
      <img src={profile_img} alt="Alex Bennett Profile" />
      <h1><span>I'm Phelix Buddy,</span> Full-stack developer based in Kenya.</h1>
      <p>I am a Full-Stack Developer and Machine Learning specialist</p>
      <div className="hero-action">
        <div className="hero-connect">
          <AnchorLink className='anchor-link' href='#contact'>
            Connect with me
          </AnchorLink>
        </div>
        <div className="hero-resume">
          {/* Download button styled as white text with no underline */}
          <a href="/files/resume.pdf" download>Download Resume</a>
        </div>
      </div>
    </div>
  );
}

export default Hero;
