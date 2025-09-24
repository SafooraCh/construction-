// src/pages/Home.js
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const Home = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("nav-home");

  // Simulate loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  // Services data
  const services = [
    {
      id: 1,
      title: "Engineering techniques & implementation",
      image: "images/servicess1.png",
      icon: "images/services_icon1.png",
    },
    {
      id: 2,
      title: "Engineering techniques & implementation",
      image: "images/servicess2.png",
      icon: "images/services_icon1.png",
    },
    {
      id: 3,
      title: "Engineering techniques & implementation",
      image: "images/servicess3.png",
      icon: "images/services_icon1.png",
    },
  ];

  // Projects data
  const projects = [
    {
      id: 1,
      title: "Floride Chemicals",
      category: "Factory",
      image: "images/project1.png",
    },
    {
      id: 2,
      title: "Floride Chemicals",
      category: "Factory",
      image: "images/project2.png",
    },
    {
      id: 3,
      title: "Floride Chemicals",
      category: "Factory",
      image: "images/project3.png",
    },
    {
      id: 4,
      title: "Floride Chemicals",
      category: "Factory",
      image: "images/project4.png",
    },
    {
      id: 5,
      title: "Floride Chemicals",
      category: "Factory",
      image: "images/project5.png",
    },
    {
      id: 6,
      title: "Floride Chemicals",
      category: "Factory",
      image: "images/project6.png",
    },
  ];

  // Team data
  const teamMembers = [
    {
      id: 1,
      name: "Ethan Welch",
      position: "UX Designer",
      image: "images/team1.png",
    },
    {
      id: 2,
      name: "Ethan Welch",
      position: "UX Designer",
      image: "images/team2.png",
    },
    {
      id: 3,
      name: "Ethan Welch",
      position: "UX Designer",
      image: "images/team3.png",
    },
  ];

  // Testimonials data
  const testimonials = [
    {
      id: 1,
      text: "Mollit anim laborum.Dvcuis aute iruxvfg dhjkolohr in re voluptate velit esscillumlore eu quife nrulla parihatur. Excghcepteur sfwsignjnt occa cupidatat non aute iruxvfg dhjinulpadeserunt mollitemnth incididbnt ut;o5tu layjobore mofllit anim. Mollit anim laborum.Dvcuis aute iruxvfg dhjkolohr in re voluptate velit esscillumlore eu quife nrulla parihatur. Excghcepteur sfwsignjn.",
      author: "Jessya Inn",
      position: "Co Founder",
    },
    {
      id: 2,
      text: "Mollit anim laborum.Dvcuis aute iruxvfg dhjkolohr in re voluptate velit esscillumlore eu quife nrulla parihatur. Excghcepteur sfwsignjnt occa cupidatat non aute iruxvfg dhjinulpadeserunt mollitemnth incididbnt ut;o5tu layjobore mofllit anim. Mollit anim laborum.Dvcuis aute iruxvfg dhjkolohr in re voluptate velit esscillumlore eu quife nrulla parihatur. Excghcepteur sfwsignjn.",
      author: "Jessya Inn",
      position: "Co Founder",
    },
  ];

  // News data
  const newsItems = [
    {
      id: 1,
      title: "Footprints in Time is perfect House in Kurashiki",
      date: "24",
      month: "Now",
      category: "Properties",
      image: "images/david_1.png",
    },
    {
      id: 2,
      title: "Footprints in Time is perfect House in Kurashiki",
      date: "24",
      month: "Now",
      category: "Properties",
      image: "images/david_2.png",
    },
  ];

  // Project categories
  const categories = [
    { id: "nav-home", label: "Show all" },
    { id: "nav-profile", label: "Intorior" },
    { id: "nav-contact", label: "Recent" },
    { id: "nav-last", label: "Big building" },
    { id: "nav-technology", label: "Park" },
  ];

  return (
    <div className="home-page">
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

      {/* Hero Slider */}
      <div className="slider-area">
        <div className="slider-active">
          <div
            className="single-slider hero-overly slider-height d-flex align-items-center"
            style={{ backgroundImage: "url('assets/img/hero/h1_hero.jpg')" }}
          >
            <div className="container">
              <div className="row">
                <div className="col-lg-11">
                  <div className="hero__caption">
                    <div className="hero-text1">
                      <span>hand car wash and detailing service</span>
                    </div>
                    <h1>advanced</h1>
                    <div className="stock-text">
                      <h2>Construction</h2>
                      <h2>Construction</h2>
                    </div>
                    <div className="hero-text2 mt-110">
                      <span>
                        <Link to="/services" className="btn">
                          Our Services
                        </Link>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div
            className="single-slider hero-overly slider-height d-flex align-items-center"
            style={{ backgroundImage: "url('assets/img/hero/h1_hero.jpg')" }}
          >
            <div className="container">
              <div className="row">
                <div className="col-lg-11">
                  <div className="hero__caption">
                    <div className="hero-text1">
                      <span>professional construction services</span>
                    </div>
                    <h1>quality</h1>
                    <div className="stock-text">
                      <h2>Building</h2>
                      <h2>Building</h2>
                    </div>
                    <div className="hero-text2 mt-110">
                      <span>
                        <Link to="/services" className="btn">
                          Our Services
                        </Link>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Services Section */}
      <div className="services-area1 section-padding30">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="section-tittle mb-55">
                <div className="front-text">
                  <h2>Our Services</h2>
                </div>
                <span className="back-text">Services</span>
              </div>
            </div>
          </div>
          <div className="row">
            {services.map((service) => (
              <div key={service.id} className="col-xl-4 col-lg-4 col-md-6">
                <div className="single-service-cap mb-30">
                  <div className="service-img">
                    <img src={service.image} alt="" />
                  </div>
                  <div className="service-cap">
                    <h4>
                      <Link to={`/services-details/${service.id}`}>
                        {service.title}
                      </Link>
                    </h4>
                    <Link
                      to={`/services-details/${service.id}`}
                      className="more-btn"
                    >
                      Read More <i className="ti-plus"></i>
                    </Link>
                  </div>
                  <div className="service-icon">
                    <img src={service.icon} alt="" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* About Section */}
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
              <Link to="/about" className="btn red-btn2">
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

      {/* Projects Section */}
      <section className="project-area section-padding30">
        <div className="container">
          <div className="project-heading mb-35">
            <div className="row align-items-end">
              <div className="col-lg-6">
                <div className="section-tittle section-tittle3">
                  <div className="front-text">
                    <h2>Our Projects</h2>
                  </div>
                  <span className="back-text">Gallery</span>
                </div>
              </div>
              <div className="col-lg-6">
                <div className="properties__button">
                  <nav>
                    <div className="nav nav-tabs" id="nav-tab" role="tablist">
                      {categories.map((category) => (
                        <a
                          key={category.id}
                          className={`nav-item nav-link ${
                            activeTab === category.id ? "active" : ""
                          }`}
                          onClick={(e) => {
                            e.preventDefault();
                            setActiveTab(category.id);
                          }}
                          href={`#${category.id}`}
                          role="tab"
                          aria-controls={category.id}
                          aria-selected={activeTab === category.id}
                        >
                          {category.label}
                        </a>
                      ))}
                    </div>
                  </nav>
                </div>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-12">
              <div className="tab-content">
                <div
                  className={`tab-pane fade ${
                    activeTab === "nav-home" ? "active show" : ""
                  }`}
                  id="nav-home"
                >
                  <div className="project-caption">
                    <div className="row">
                      {projects.map((project) => (
                        <div key={project.id} className="col-lg-4 col-md-6">
                          <div className="single-project mb-30">
                            <div className="project-img">
                              <img src={project.image} alt="" />
                            </div>
                            <div className="project-cap">
                              <Link
                                to={`/project-details/${project.id}`}
                                className="plus-btn"
                              >
                                <i className="ti-plus"></i>
                              </Link>
                              <h4>
                                <Link to={`/project-details/${project.id}`}>
                                  {project.title}
                                </Link>
                              </h4>
                              <h4>
                                <Link to={`/project-details/${project.id}`}>
                                  {project.category}
                                </Link>
                              </h4>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                {/* Repeat similar structure for other tabs */}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        className="contact-with-area"
        style={{ backgroundImage: "url('assets/img/gallery/section-bg2.jpg')" }}
      >
        <div className="container">
          <div className="row">
            <div className="col-xl-8 col-lg-9 offset-xl-1 offset-lg-1">
              <div className="contact-us-caption">
                <div className="team-info mb-30 pt-45">
                  <div className="section-tittle section-tittle4">
                    <div className="front-text">
                      <h2>Lets talk with us</h2>
                    </div>
                    <span className="back-text">Lets chat</span>
                  </div>
                  <p>
                    Mollit anim laborum.Dvcuis aute iruxvfg dhjkolohr in re
                    voluptate velit esscillumlore eu quife nrulla parihatur.
                    Excghcepteur sfwsignjnt occa cupidatat non aute iruxvfg
                    dhjinulpadeserunt mollitemnth incididbnt ut;o5tu layjobore
                    mofllit anim.
                  </p>
                  <Link to="/contact" className="white-btn">
                    read more
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CountDown Section */}
      <div className="count-area">
        <div className="container">
          <div
            className="count-wrapper count-bg"
            style={{
              backgroundImage: "url('assets/img/gallery/section-bg3.jpg')",
            }}
          >
            <div className="row justify-content-center">
              <div className="col-lg-4 col-md-4 col-sm-6">
                <div className="count-clients">
                  <div className="single-counter">
                    <div className="count-number">
                      <span>34</span>
                    </div>
                    <div className="count-text">
                      <p>Machinery</p>
                      <h5>Tools</h5>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-4 col-md-4 col-sm-6">
                <div className="count-clients">
                  <div className="single-counter">
                    <div className="count-number">
                      <span>76</span>
                    </div>
                    <div className="count-text">
                      <p>Machinery</p>
                      <h5>Tools</h5>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-4 col-md-4 col-sm-6">
                <div className="count-clients">
                  <div className="single-counter">
                    <div className="count-number">
                      <span>08</span>
                    </div>
                    <div className="count-text">
                      <p>Machinery</p>
                      <h5>Tools</h5>
                    </div>
                  </div>
                </div>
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
                    <img src={member.image} alt="" />
                  </div>
                  <div className="team-caption">
                    <span>{member.position}</span>
                    <h3>{member.name}</h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Testimonial Section */}
      <div className="testimonial-area t-bg testimonial-padding">
        <div className="container">
          <div className="row">
            <div className="col-xl-12">
              <div className="section-tittle section-tittle6 mb-50">
                <div className="front-text">
                  <h2>Testimonial</h2>
                </div>
                <span className="back-text">Feedback</span>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-xl-10 col-lg-11 col-md-10 offset-xl-1">
              <div className="h1-testimonial-active">
                {testimonials.map((testimonial) => (
                  <div key={testimonial.id} className="single-testimonial">
                    <div className="testimonial-caption">
                      <div className="testimonial-top-cap">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="86px"
                          height="63px"
                        >
                          <path
                            fillRule="evenodd"
                            strokeWidth="1px"
                            stroke="rgb(255, 95, 19)"
                            fillOpacity="0"
                            fill="rgb(0, 0, 0)"
                            d="M82.623,59.861 L48.661,59.861 L48.661,25.988 L59.982,3.406 L76.963,3.406 L65.642,25.988 L82.623,25.988 L82.623,59.861 ZM3.377,25.988 L14.698,3.406 L31.679,3.406 L20.358,25.988 L37.340,25.988 L37.340,59.861 L3.377,59.861 L3.377,25.988 Z"
                          ></path>
                        </svg>
                        <p>{testimonial.text}</p>
                      </div>
                      <div className="testimonial-founder d-flex align-items-center">
                        <div className="founder-text">
                          <span>{testimonial.author}</span>
                          <p>{testimonial.position}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Latest News Section */}
      <div className="latest-news-area section-padding30">
        <div className="container">
          <div className="row">
            <div className="col-xl-12">
              <div className="section-tittle section-tittle7 mb-50">
                <div className="front-text">
                  <h2>latest news</h2>
                </div>
                <span className="back-text">Our Blog</span>
              </div>
            </div>
          </div>
          <div className="row">
            {newsItems.map((item) => (
              <div key={item.id} className="col-xl-6 col-lg-6 col-md-6">
                <div className="single-news mb-30">
                  <div className="news-img">
                    <img src={item.image} alt="" />
                    <div className="news-date text-center">
                      <span>{item.date}</span>
                      <p>{item.month}</p>
                    </div>
                  </div>
                  <div className="news-caption">
                    <ul className="david-info">
                      <li> | {item.category}</li>
                    </ul>
                    <h2>
                      <Link to="/single-blog">{item.title}</Link>
                    </h2>
                    <Link to="/single-blog" className="d-btn">
                      Read more »
                    </Link>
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

export default Home;
