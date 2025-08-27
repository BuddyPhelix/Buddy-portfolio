import React, { useState } from "react";
import "./Contacts.css";
import mail_icon from "../../assets/mail_icon.svg";
import location_icon from "../../assets/location_icon.svg";
import call_icon from "../../assets/call_icon.svg"; 

const Contact = () => {
  const [result, setResult] = useState(""); // State for result message

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "61503b20-bd74-4548-9edd-af3eafde984e");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      const data = await response.json();

      if (data.success) {
        setResult("Form Submitted Successfully");
        event.target.reset();
      } else {
        console.log("Error", data);
        setResult(data.message);
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      setResult("An error occurred. Please try again.");
    }
  };

  return (
    <div id='contact' className="contact">
      <div className="contact-title">
        <h1>Get in touch</h1>
      </div>

      <div className="contact-section">
        <div className="contact-left">
          <h1>Let's talk</h1>
          <p>
            Have something on your mind? Drop me a message and I'll get back to
            you soon.
          </p>

          <div className="contact-details">
            <div className="contact-detail">
              <img src={mail_icon} alt="email" />
              <p>buddyphelix@gmail.com</p>
            </div>

            <div className="contact-detail">
              <img src={location_icon} alt="location" />
              <p>Nairobi, Kenya</p>
            </div>

            <div className="contact-detail">
              <img src={call_icon} alt="phone" />
              <p>+254 792 467 212/+254114525057</p>
            </div>
          </div>
        </div>
        <form onSubmit={onSubmit} className="contact-right">
          <label htmlFor="name">Your Name</label>
          <input type="text" placeholder="Enter your name" name="name" id="name" />
          <label htmlFor="email">Your Email</label>
          <input type="email" placeholder="Enter your email" name="email" id="email" />
          <label htmlFor="message">Write your message here</label>
          <textarea
            name="message"
            id="message"
            rows="8"
            placeholder="Enter your message"
          ></textarea>
          <button type="submit" className="contact-submit">
            Submit now
          </button>
          {result && <p className="result-message">{result}</p>} {/* Display result message */}
        </form>
      </div>
    </div>
  );
};

export default Contact;
