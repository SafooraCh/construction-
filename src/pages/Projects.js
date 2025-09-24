// src/pages/Projects.js
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "../css/project.css";
const Projects = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("nav-home");

  // Simulate loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  // Project categories
  const categories = [
    { id: "nav-home", label: "Show all" },
    { id: "nav-profile", label: "Interior" },
    { id: "nav-contact", label: "Recent" },
    { id: "nav-last", label: "Big building" },
    { id: "nav-technology", label: "Park" },
  ];

  // Projects data organized by category
  const projectsByCategory = {
    "nav-home": [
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
    ],
    "nav-profile": [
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
    ],
    "nav-contact": [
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
    ],
    "nav-last": [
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
    ],
    "nav-technology": [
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
    ],
  };

  // Get projects for the active tab
  const currentProjects = projectsByCategory[activeTab] || [];

  return (
    <div className="projects-page">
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
                <h2>Our Projects</h2>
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
                        Our Projects
                      </li>
                    </ol>
                  </nav>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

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
                {categories.map((category) => (
                  <div
                    key={category.id}
                    className={`tab-pane fade ${
                      activeTab === category.id ? "active show" : ""
                    }`}
                    id={category.id}
                    role="tabpanel"
                    aria-labelledby={`${category.id}-tab`}
                  >
                    <div className="project-caption">
                      <div className="row">
                        {currentProjects.map((project) => (
                          <div
                            key={`${category.id}-${project.id}`}
                            className="col-lg-4 col-md-6"
                          >
                            <div className="single-project mb-30">
                              <div className="project-img">
                                <img src={project.image} alt={project.title} />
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
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Projects;
