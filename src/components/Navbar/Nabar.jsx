import React, { useState } from "react";
import "./Navbar.css";
import logo from "../../assets/logo.png";
import underline from "../../assets/nav_underline.svg";
import AnchorLink from "react-anchor-link-smooth-scroll";
import menu_open from '../../assets/menu_open.svg';
import menu_close from '../../assets/menu_close.svg';

const Navbar = () => {
  const [menu, setMenu] = useState("home");
  const [isOpen, setIsOpen] = useState(false); // Mobile menu open/close state

  return (
    <div className="navbar">
      <img src={logo} alt="Logo" />
      <img
        src={menu_open}
        onClick={() => setIsOpen(true)}
        alt="Open Menu"
        className="nav-mob-open"
      />

      <ul className={`nav-menu ${isOpen ? "open" : ""}`}>
        <img
          src={menu_close}
          onClick={() => setIsOpen(false)}
          alt="Close Menu"
          className="nav-mob-close"
        />

        <li>
          <AnchorLink className="anchor-link" href="#home">
            <p onClick={() => { setMenu("home"); setIsOpen(false); }}>Home</p>
          </AnchorLink>
          {menu === "home" && <img src={underline} alt="" />}
        </li>

        <li>
          <AnchorLink className="anchor-link" href="#about">
            <p onClick={() => { setMenu("about"); setIsOpen(false); }}>About Me</p>
          </AnchorLink>
          {menu === "about" && <img src={underline} alt="" />}
        </li>

        <li>
          <AnchorLink className="anchor-link" href="#services">
            <p onClick={() => { setMenu("services"); setIsOpen(false); }}>Services</p>
          </AnchorLink>
          {menu === "services" && <img src={underline} alt="" />}
        </li>

        <li>
          <AnchorLink className="anchor-link" href="#work">
            <p onClick={() => { setMenu("work"); setIsOpen(false); }}>Portfolio</p>
          </AnchorLink>
          {menu === "work" && <img src={underline} alt="" />}
        </li>

        <li>
          <AnchorLink className="anchor-link" href="#contact">
            <p onClick={() => { setMenu("contact"); setIsOpen(false); }}>Contact</p>
          </AnchorLink>
          {menu === "contact" && <img src={underline} alt="" />}
        </li>
      </ul>

      <div className="nav-connect">
        <AnchorLink className="anchor-link" href="#contact">
          Connect With Me
        </AnchorLink>
      </div>
    </div>
  );
};

export default Navbar;
