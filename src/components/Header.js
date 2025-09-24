// src/components/Header.js
import React, { useState } from "react";
import { Link } from "react-router-dom";

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { name: "Home", link: "/" },
    { name: "About", link: "/about" },
    { name: "Projects", link: "/projects" },
    { name: "Services", link: "/services" },
    {
      name: "Blog",
      link: "/blog",
      subItems: [
        { name: "Blog", link: "/blog" },
        { name: "Blog Details", link: "/blog/single-blog" },
      ],
    },
    {
      name: "Pages",
      link: "#",
      subItems: [
        { name: "Element", link: "/elements" },
        { name: "Projects Details", link: "/project-details" },
        { name: "Services Details", link: "/services-details" },
      ],
    },
    { name: "Contact", link: "/contact" },
  ];

  return (
    <header>
      <div className="header-area header-transparent">
        <div className="main-header">
          {/* Header top */}
          <div className="header-top d-none d-lg-block">
            <div className="container-fluid">
              <div className="row d-flex justify-content-between align-items-center">
                <div className="header-info-left">
                  <ul>
                    <li>+(123) 1234-567-8901</li>
                    <li>
                      <a href="mailto:info@example.com">info@example.com</a>
                    </li>
                    <li>Mon - Sat 8:00 - 17:30, Sunday - CLOSED</li>
                  </ul>
                </div>
                <div className="header-info-right">
                  <ul className="header-social">
                    <li>
                      <a href="#">
                        <i className="fab fa-twitter"></i>
                      </a>
                    </li>
                    <li>
                      <a href="#">
                        <i className="fab fa-facebook-f"></i>
                      </a>
                    </li>
                    <li>
                      <a href="#">
                        <i className="fab fa-linkedin-in"></i>
                      </a>
                    </li>
                    <li>
                      <a href="#">
                        <i className="fab fa-google-plus-g"></i>
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Main header */}
          <div className="header-bottom header-sticky">
            <div className="container-fluid">
              <div className="row align-items-center">
                {/* Logo */}
                <div className="col-xl-2 col-lg-2 col-md-1">
                  <div className="logo">
                    <Link to="/" className="big-logo">
                      <img src="images/logo.png" alt="" />
                    </Link>
                    <Link to="/" className="small-logo">
                      <img src="images/loder-logo.png" alt="" />
                    </Link>
                  </div>
                </div>

                {/* Main menu */}
                <div className="col-xl-8 col-lg-8 col-md-8">
                  <div className="main-menu f-right d-none d-lg-block">
                    <nav>
                      <ul id="navigation">
                        {navItems.map((item, index) => (
                          <li key={index}>
                            <Link to={item.link}>{item.name}</Link>
                            {item.subItems && (
                              <ul className="submenu">
                                {item.subItems.map((subItem, subIndex) => (
                                  <li key={subIndex}>
                                    <Link to={subItem.link}>
                                      {subItem.name}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            )}
                          </li>
                        ))}
                      </ul>
                    </nav>
                  </div>
                </div>

                {/* Contact button */}
                <div className="col-xl-2 col-lg-2 col-md-3">
                  <div className="header-right-btn f-right d-none d-lg-block">
                    <Link to="/contact" className="btn">
                      Contact Now
                    </Link>
                  </div>
                </div>

                {/* Mobile menu */}
                <div className="col-12">
                  <div className="mobile_menu d-block d-lg-none">
                    <button
                      className="mobile-menu-btn"
                      onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                      <i className="ti-menu"></i>
                    </button>
                    {mobileMenuOpen && (
                      <ul className="mobile-menu-list">
                        {navItems.map((item, index) => (
                          <li key={index}>
                            <Link to={item.link}>{item.name}</Link>
                            {item.subItems && (
                              <ul className="submenu">
                                {item.subItems.map((subItem, subIndex) => (
                                  <li key={subIndex}>
                                    <Link to={subItem.link}>
                                      {subItem.name}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            )}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
