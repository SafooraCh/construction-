// src/pages/ProjectDetails.js
import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import "../css/project-details.css";
const ProjectDetails = () => {
  const [isLoading, setIsLoading] = useState(true);
  const { id } = useParams();

  // Simulate loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  // Project data (in a real app, this would come from an API)
  const projectData = {
    id: id,
    title: "Floride Chemicals Factory",
    description: [
      "Mollit anim laborum.Dvcuis aute iruxvfg dhjkolohr in re voluptate velit esscillumlore eu quife nrulla parihatur. Excghcepteur sfwsignjnt occa cupidatat non aute iruxvfg dhjinulpadeserunt mollitemnth incididbnt ut;o5tu layjobore mofllit anim.",
      "Mollit anim laborum.Dvcuis aute iruxvfg dhjkolohr in re voluptate velit esscillumlore eu quife nrulla parihatur. Excghcepteur sfwsignjnt occa cupidatat non aute iruxvfg dhjinulpadeserunt mollitemnth incididbnt ut;o5tu layjobore mofllit anim.",
      "Mollit anim laborum.Dvcuis aute iruxvfg dhjkolohr in re voluptate velit esscillumlore eu quife nrulla parihatur. Excghcepteur sfwsignjnt occa cupidatat non aute iruxvfg dhjinulpadeserunt mollitemnth incididbnt ut;o5tu layjobore mofllit anim.",
    ],
    info: {
      client: "Floride Chemicals",
      category: "Factory",
      startDate: "10-Jan-2023",
      endDate: "15-Dec-2023",
      location: "New York, USA",
      value: "$2,500,000",
    },
    gallery: [
      "images/project_details1.jpg",
      "images/project_details2.jpg",
      "images/project_details3.jpg",
      "images/project_details4.jpg",
    ],
    features: [
      {
        icon: "flaticon-engineering",
        title: "Engineering",
        description:
          "Mollit anim laborum.Dvcuis aute iruxvfg dhjkolohr in re voluptate velit esscillumlore eu quife nrulla.",
      },
      {
        icon: "flaticon-architect",
        title: "Architecture",
        description:
          "Mollit anim laborum.Dvcuis aute iruxvfg dhjkolohr in re voluptate velit esscillumlore eu quife nrulla.",
      },
      {
        icon: "flaticon-crane",
        title: "Construction",
        description:
          "Mollit anim laborum.Dvcuis aute iruxvfg dhjkolohr in re voluptate velit esscillumlore eu quife nrulla.",
      },
    ],
    challenge: [
      "Mollit anim laborum.Dvcuis aute iruxvfg dhjkolohr in re voluptate velit esscillumlore eu quife nrulla parihatur. Excghcepteur sfwsignjnt occa cupidatat non aute iruxvfg dhjinulpadeserunt mollitemnth incididbnt ut;o5tu layjobore mofllit anim.",
      "Mollit anim laborum.Dvcuis aute iruxvfg dhjkolohr in re voluptate velit esscillumlore eu quife nrulla parihatur. Excghcepteur sfwsignjnt occa cupidatat non aute iruxvfg dhjinulpadeserunt mollitemnth incididbnt ut;o5tu layjobore mofllit anim.",
    ],
    result: [
      "Mollit anim laborum.Dvcuis aute iruxvfg dhjkolohr in re voluptate velit esscillumlore eu quife nrulla parihatur. Excghcepteur sfwsignjnt occa cupidatat non aute iruxvfg dhjinulpadeserunt mollitemnth incididbnt ut;o5tu layjobore mofllit anim.",
      "Mollit anim laborum.Dvcuis aute iruxvfg dhjkolohr in re voluptate velit esscillumlore eu quife nrulla parihatur. Excghcepteur sfwsignjnt occa cupidatat non aute iruxvfg dhjinulpadeserunt mollitemnth incididbnt ut;o5tu layjobore mofllit anim.",
    ],
    navigation: {
      previous: {
        title: "Industrial Building",
        url: "/project-details/2",
      },
      next: {
        title: "Shopping Mall",
        url: "/project-details/3",
      },
    },
  };

  return (
    <div className="project-details-page">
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
                <h2>Project Details</h2>
                <div className="breadcrumb-menu">
                  <nav aria-label="breadcrumb">
                    <ol className="breadcrumb justify-content-center">
                      <li className="breadcrumb-item">
                        <Link to="/">Home</Link>
                      </li>
                      <li className="breadcrumb-item">
                        <Link to="/projects">Projects</Link>
                      </li>
                      <li
                        className="breadcrumb-item active"
                        aria-current="page"
                      >
                        Project Details
                      </li>
                    </ol>
                  </nav>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Project Details */}
      <div className="project-details-area section-padding30">
        <div className="container">
          <div className="row">
            <div className="col-lg-8">
              <div className="project-details-cap">
                <h4>{projectData.title}</h4>
                {projectData.description.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>
            <div className="col-lg-4">
              <div className="project-details-info">
                <h4>Project Information</h4>
                <ul>
                  <li>
                    <span>Client:</span> {projectData.info.client}
                  </li>
                  <li>
                    <span>Category:</span> {projectData.info.category}
                  </li>
                  <li>
                    <span>Start Date:</span> {projectData.info.startDate}
                  </li>
                  <li>
                    <span>End Date:</span> {projectData.info.endDate}
                  </li>
                  <li>
                    <span>Location:</span> {projectData.info.location}
                  </li>
                  <li>
                    <span>Project Value:</span> {projectData.info.value}
                  </li>
                </ul>
                <Link to="#" className="btn">
                  Visit Project
                </Link>
              </div>
            </div>
          </div>

          {/* Project Gallery */}
          <div className="row mt-50">
            <div className="col-lg-12">
              <div className="project-details-gallery">
                <h4>Project Gallery</h4>
                <div className="row">
                  {projectData.gallery.map((image, index) => (
                    <div key={index} className="col-lg-6 col-md-6">
                      <div className="project-details-img mb-30">
                        <img src={image} alt={`Project image ${index + 1}`} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Project Features */}
          <div className="row mt-50">
            <div className="col-lg-12">
              <div className="project-details-features">
                <h4>Project Features</h4>
                <div className="row">
                  {projectData.features.map((feature, index) => (
                    <div key={index} className="col-lg-4 col-md-4">
                      <div className="features-cap">
                        <div className="features-icon">
                          <i className={feature.icon}></i>
                        </div>
                        <h5>{feature.title}</h5>
                        <p>{feature.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Project Challenge */}
          <div className="row mt-50">
            <div className="col-lg-12">
              <div className="project-details-challenge">
                <h4>Project Challenge</h4>
                {projectData.challenge.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>

          {/* Project Result */}
          <div className="row mt-50">
            <div className="col-lg-12">
              <div className="project-details-result">
                <h4>Project Result</h4>
                {projectData.result.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>

          {/* Project Navigation */}
          <div className="row mt-50">
            <div className="col-lg-12">
              <div className="project-details-navigation">
                <div className="row">
                  <div className="col-lg-6">
                    <div className="prev-project">
                      <Link to={projectData.navigation.previous.url}>
                        <i className="ti-arrow-left"></i>
                        <div className="project-nav-text">
                          <h5>Previous Project</h5>
                          <p>{projectData.navigation.previous.title}</p>
                        </div>
                      </Link>
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="next-project text-right">
                      <Link to={projectData.navigation.next.url}>
                        <div className="project-nav-text">
                          <h5>Next Project</h5>
                          <p>{projectData.navigation.next.title}</p>
                        </div>
                        <i className="ti-arrow-right"></i>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetails;
