import React from "react";
import "./About.css";
import profile_img from "../../assets/profile_img.png";

const About = () => {
  return (
    <div id='about' className="about">
      <div className="about-title">
        <h1>About Me</h1>
      </div>

      <div className="about-sections">
        <div className="about-left">
          <img src={profile_img} alt="profile" />
        </div>
        <div className="about-right">
          <div className="about-para">
            <p>
              Full-Stack Developer skilled in React, Django, Node.js, and Machine Learning, with experience in competitive programming, technical writing, and building impactful software solutions.
            </p>
          </div>
        </div>
      </div>

      <div className="about-skills">
        <div className="about-skill">
          <p>HTML & CSS</p>
          <hr style={{ width: "80%" }} />
        </div>
        <div className="about-skill">
          <p>React JS</p>
          <hr style={{ width: "75%" }} />
        </div>
        <div className="about-skill">
          <p>Django</p>
          <hr style={{ width: "60%" }} />
        </div>
        <div className="about-skill">
          <p>PHP Laravel</p>
          <hr style={{ width: "50%" }} />
        </div>
        <div className="about-skill">
          <p>ML</p>
          <hr style={{ width: "30%" }} />
        </div>
      </div>

      <div className="about-achievements">
        <div className="about-achievement">
          <h1>05+</h1>
          <p>TECH CHALLENGES</p>
        </div>
        <hr />

        <div className="about-achievement">
          <h1>20+</h1>
          <p>PROJECTS COMPLETED</p>
        </div>
        <hr />

        <div className="about-achievement">
          <h1>15+</h1>
          <p>HAPPY CLIENTS</p>
        </div>
      </div>
    </div>
  );
};

export default About;
