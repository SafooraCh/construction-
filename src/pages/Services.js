// src/pages/Services.js
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "../css/services.css";
const Services = () => {
  const [isLoading, setIsLoading] = useState(true);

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
      title: "Building Construction & Renovation",
      image: "images/servicess2.png",
      icon: "images/services_icon1.png",
    },
    {
      id: 3,
      title: "Architecture Design & Planning",
      image: "images/servicess3.png",
      icon: "images/services_icon1.png",
    },
    {
      id: 4,
      title: "Project Management",
      image: "images/servicess4.png",
      icon: "images/services_icon1.png",
    },
    {
      id: 5,
      title: "Interior Design",
      image: "images/servicess5.png",
      icon: "images/services_icon1.png",
    },
    {
      id: 6,
      title: "Consulting Services",
      image: "images/servicess6.png",
      icon: "images/services_icon1.png",
    },
  ];

  // Process data
  const processSteps = [
    {
      id: 1,
      title: "Planning",
      description:
        "Mollit anim laborum.Dvcuis aute iruxvfg dhjkolohr in re voluptate velit esscillumlore eu quife nrulla parihatur.",
      image: "images/process1.png",
    },
    {
      id: 2,
      title: "Design",
      description:
        "Mollit anim laborum.Dvcuis aute iruxvfg dhjkolohr in re voluptate velit esscillumlore eu quife nrulla parihatur.",
      image: "images/process2.png",
    },
    {
      id: 3,
      title: "Building",
      description:
        "Mollit anim laborum.Dvcuis aute iruxvfg dhjkolohr in re voluptate velit esscillumlore eu quife nrulla parihatur.",
      image: "images/process3.png",
    },
  ];

  return (
    <div className="services-page">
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
                <h2>Our Services</h2>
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
                        Our Services
                      </li>
                    </ol>
                  </nav>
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
                    <img src={service.image} alt={service.title} />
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

      {/* Service Process Section */}
      <div className="service-process-area section-padding30">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="section-tittle mb-55">
                <div className="front-text">
                  <h2>Our Work Process</h2>
                </div>
                <span className="back-text">Process</span>
              </div>
            </div>
          </div>
          <div className="row">
            {processSteps.map((step) => (
              <div key={step.id} className="col-lg-4 col-md-6">
                <div className="single-process text-center mb-30">
                  <div className="process-icon">
                    <img src={step.image} alt={step.title} />
                  </div>
                  <div className="process-cap">
                    <h4>
                      0{step.id}. {step.title}
                    </h4>
                    <p>{step.description}</p>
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

export default Services;
