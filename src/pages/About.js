// src/pages/About.js
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "../css/about.css";

const About = () => {
  const [isLoading, setIsLoading] = useState(true);

  // Simulate loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  // Team data
  const teamMembers = [
    {
      id: 1,
      name: "Ethan Welch",
      position: "CEO & Founder",
      image: "images/team1.png",
      social: {
        facebook: "#",
        twitter: "#",
        linkedin: "#",
      },
    },
    {
      id: 2,
      name: "Olivia Johnson",
      position: "Project Manager",
      image: "images/team2.png",
      social: {
        facebook: "#",
        twitter: "#",
        linkedin: "#",
      },
    },
    {
      id: 3,
      name: "Michael Smith",
      position: "Head Engineer",
      image: "images/team3.png",
      social: {
        facebook: "#",
        twitter: "#",
        linkedin: "#",
      },
    },
  ];

  return (
    <div className="about-page">
      {/* Preloader */}
      {isLoading && (
        <div id="preloader-active">
          <div className="preloader d-flex align-items-center justify-content-center">
            <div className="preloader-inner position-relative">
              <div className="preloader-circle"></div>
              <div className="preloader-img pere-text">
                <img src="images/loder-logo.png" alt="" />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Breadcrumb Section */}
      <div
        className="page-title-area pt-160 pb-140"
        style={{ backgroundImage: "url('assets/img/page-title/page-bg.jpg')" }}
      >
        <div className="container">
          <div className="row">
            <div className="col-xl-12">
              <div className="page-tittle text-center">
                <h2>About Us</h2>
                <div className="breadcrumb-menu">
                  <nav aria-label="breadcrumb">
                    <ol className="breadcrumb justify-content-center">
                      <li className="breadcrumb-item">
                        <Link to="/">Home</Link>
                      </li>
                      <li
                        className="breadcrumb-item active"
                        aria-current="page"
                      >
                        About Us
                      </li>
                    </ol>
                  </nav>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* About Area */}
      <section className="support-company-area fix pt-10">
        <div className="support-wrapper align-items-end">
          <div className="left-content">
            <div className="section-tittle section-tittle2 mb-55">
              <div className="front-text">
                <h2>Who we are</h2>
              </div>
              <span className="back-text">About us</span>
            </div>
            <div className="support-caption">
              <p className="pera-top">
                Mollit anim laborum duis au dolor in voluptcate velit ess cillum
                dolore eu lore dsu quality mollit anim laborumuis au dolor in
                voluptate velit cillu.
              </p>
              <p>
                Mollit anim laborum.Dvcuis aute iruxvfg dhjkolohr in re
                voluptate velit esscillumlore eu quife nrulla parihatur.
                Excghcepteur sfwsignjnt occa cupidatat non aute iruxvfg
                dhjinulpadeserunt mollitemnth incididbnt ut;o5tu layjobore
                mofllit anim.
              </p>
              <Link to="#" className="btn red-btn2">
                read more
              </Link>
            </div>
          </div>
          <div className="right-content">
            <div className="right-img">
              <img src="images/safe_in.png" alt="" />
            </div>
            <div className="support-img-cap text-center">
              <span>1994</span>
              <p>Since</p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Mission */}
      <div className="our-mission-area section-padding30">
        <div className="container">
          <div className="row">
            <div className="col-lg-6">
              <div className="mission-img mb-30">
                <img src="images/mission.jpg" alt="" />
              </div>
            </div>
            <div className="col-lg-6">
              <div className="mission-caption">
                <div className="section-tittle section-tittle3 mb-35">
                  <div className="front-text">
                    <h2>Our Mission</h2>
                  </div>
                  <span className="back-text">Mission</span>
                </div>
                <p>
                  Mollit anim laborum.Dvcuis aute iruxvfg dhjkolohr in re
                  voluptate velit esscillumlore eu quife nrulla parihatur.
                  Excghcepteur sfwsignjnt occa cupidatat non aute iruxvfg
                  dhjinulpadeserunt mollitemnth incididbnt ut;o5tu layjobore
                  mofllit anim.
                </p>
                <p>
                  Mollit anim laborum.Dvcuis aute iruxvfg dhjkolohr in re
                  voluptate velit esscillumlore eu quife nrulla parihatur.
                  Excghcepteur sfwsignjnt occa cupidatat non aute iruxvfg
                  dhjinulpadeserunt mollitemnth incididbnt ut;o5tu layjobore
                  mofllit anim.
                </p>
                <Link to="#" className="btn">
                  Learn More
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Our Vision */}
      <div className="our-mission-area section-padding30">
        <div className="container">
          <div className="row">
            <div className="col-lg-6">
              <div className="mission-caption">
                <div className="section-tittle section-tittle3 mb-35">
                  <div className="front-text">
                    <h2>Our Vision</h2>
                  </div>
                  <span className="back-text">Vision</span>
                </div>
                <p>
                  Mollit anim laborum.Dvcuis aute iruxvfg dhjkolohr in re
                  voluptate velit esscillumlore eu quife nrulla parihatur.
                  Excghcepteur sfwsignjnt occa cupidatat non aute iruxvfg
                  dhjinulpadeserunt mollitemnth incididbnt ut;o5tu layjobore
                  mofllit anim.
                </p>
                <p>
                  Mollit anim laborum.Dvcuis aute iruxvfg dhjkolohr in re
                  voluptate velit esscillumlore eu quife nrulla parihatur.
                  Excghcepteur sfwsignjnt occa cupidatat non aute iruxvfg
                  dhjinulpadeserunt mollitemnth incididbnt ut;o5tu layjobore
                  mofllit anim.
                </p>
                <Link to="#" className="btn">
                  Learn More
                </Link>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="mission-img mb-30">
                <img src="images/vision.jpg" alt="" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Team Section */}
      <div className="team-area section-padding30">
        <div className="container">
          <div className="row">
            <div className="col-xl-12">
              <div className="section-tittle section-tittle5 mb-50">
                <div className="front-text">
                  <h2>Our team</h2>
                </div>
                <span className="back-text">experts</span>
              </div>
            </div>
          </div>
          <div className="row">
            {teamMembers.map((member) => (
              <div
                key={member.id}
                className="col-xl-4 col-lg-4 col-md-6 col-sm-"
              >
                <div className="single-team mb-30">
                  <div className="team-img">
                    <img src={member.image} alt={member.name} />
                  </div>
                  <div className="team-caption">
                    <span>{member.position}</span>
                    <h3>{member.name}</h3>
                    <div className="team-social">
                      <a href={member.social.facebook}>
                        <i className="fab fa-facebook-f"></i>
                      </a>
                      <a href={member.social.twitter}>
                        <i className="fab fa-twitter"></i>
                      </a>
                      <a href={member.social.linkedin}>
                        <i className="fab fa-linkedin-in"></i>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
