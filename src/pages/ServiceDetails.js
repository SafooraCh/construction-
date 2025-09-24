// src/pages/ServiceDetails.js
import React from "react";
import { useParams } from "react-router-dom";
import "../css/service-details.css"; // Assuming you create this CSS file

const ServiceDetails = () => {
  const { id } = useParams();

  return (
    <>
      {/* breadcrumb Start */}
      <div
        className="page-title-area pt-160 pb-140"
        style={{ backgroundImage: "url('assets/img/page-title/page-bg.jpg')" }}
      >
        <div className="container">
          <div className="row">
            <div className="col-xl-12">
              <div className="page-tittle text-center">
                <h2>Service Details</h2>
                <div className="breadcrumb-menu">
                  <nav aria-label="breadcrumb">
                    <ol className="breadcrumb justify-content-center">
                      <li className="breadcrumb-item">
                        <a href="/">Home</a>
                      </li>
                      <li className="breadcrumb-item">
                        <a href="/services">Services</a>
                      </li>
                      <li
                        className="breadcrumb-item active"
                        aria-current="page"
                      >
                        Service Details
                      </li>
                    </ol>
                  </nav>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* breadcrumb End */}

      {/* Service Details Start */}
      <div className="service-details-area section-padding30">
        <div className="container">
          <div className="row">
            <div className="col-lg-8">
              <div className="service-details-cap">
                <h4>Engineering techniques & implementation</h4>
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
                <p>
                  Mollit anim laborum.Dvcuis aute iruxvfg dhjkolohr in re
                  voluptate velit esscillumlore eu quife nrulla parihatur.
                  Excghcepteur sfwsignjnt occa cupidatat non aute iruxvfg
                  dhjinulpadeserunt mollitemnth incididbnt ut;o5tu layjobore
                  mofllit anim.
                </p>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="service-details-info">
                <h4>Service Information</h4>
                <ul>
                  <li>
                    <span>Category:</span> Engineering
                  </li>
                  <li>
                    <span>Duration:</span> 1-3 Months
                  </li>
                  <li>
                    <span>Price:</span> From $5,000
                  </li>
                  <li>
                    <span>Availability:</span> Available
                  </li>
                </ul>
                <a href="/contact" className="btn">
                  Get a Quote
                </a>
              </div>
            </div>
          </div>

          <div className="row mt-50">
            <div className="col-lg-12">
              <div className="service-details-img mb-30">
                <img
                  src="https://via.placeholder.com/1200x600"
                  alt="Service Details"
                />
              </div>
            </div>
          </div>

          <div className="row mt-50">
            <div className="col-lg-12">
              <div className="service-details-features">
                <h4>Service Features</h4>
                <div className="row">
                  <div className="col-lg-4 col-md-4">
                    <div className="features-cap">
                      <div className="features-icon">
                        <i className="flaticon-engineering"></i>
                      </div>
                      <h5>Expert Team</h5>
                      <p>
                        Mollit anim laborum.Dvcuis aute iruxvfg dhjkolohr in re
                        voluptate velit esscillumlore eu quife nrulla.
                      </p>
                    </div>
                  </div>
                  <div className="col-lg-4 col-md-4">
                    <div className="features-cap">
                      <div className="features-icon">
                        <i className="flaticon-architect"></i>
                      </div>
                      <h5>Quality Service</h5>
                      <p>
                        Mollit anim laborum.Dvcuis aute iruxvfg dhjkolohr in re
                        voluptate velit esscillumlore eu quife nrulla.
                      </p>
                    </div>
                  </div>
                  <div className="col-lg-4 col-md-4">
                    <div className="features-cap">
                      <div className="features-icon">
                        <i className="flaticon-crane"></i>
                      </div>
                      <h5>Modern Equipment</h5>
                      <p>
                        Mollit anim laborum.Dvcuis aute iruxvfg dhjkolohr in re
                        voluptate velit esscillumlore eu quife nrulla.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="row mt-50">
            <div className="col-lg-12">
              <div className="service-details-process">
                <h4>Our Process</h4>
                <div className="row">
                  <div className="col-lg-4 col-md-4">
                    <div className="single-process text-center">
                      <div className="process-number">
                        <span>01</span>
                      </div>
                      <h5>Planning</h5>
                      <p>
                        Mollit anim laborum.Dvcuis aute iruxvfg dhjkolohr in re
                        voluptate velit esscillumlore eu quife nrulla parihatur.
                      </p>
                    </div>
                  </div>
                  <div className="col-lg-4 col-md-4">
                    <div className="single-process text-center">
                      <div className="process-number">
                        <span>02</span>
                      </div>
                      <h5>Design</h5>
                      <p>
                        Mollit anim laborum.Dvcuis aute iruxvfg dhjkolohr in re
                        voluptate velit esscillumlore eu quife nrulla parihatur.
                      </p>
                    </div>
                  </div>
                  <div className="col-lg-4 col-md-4">
                    <div className="single-process text-center">
                      <div className="process-number">
                        <span>03</span>
                      </div>
                      <h5>Implementation</h5>
                      <p>
                        Mollit anim laborum.Dvcuis aute iruxvfg dhjkolohr in re
                        voluptate velit esscillumlore eu quife nrulla parihatur.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="row mt-50">
            <div className="col-lg-12">
              <div className="service-details-benefits">
                <h4>Benefits</h4>
                <div className="row">
                  <div className="col-lg-6">
                    <div className="benefits-list">
                      <ul>
                        <li>
                          <i className="ti-check"></i> High quality engineering
                          solutions
                        </li>
                        <li>
                          <i className="ti-check"></i> Experienced team of
                          professionals
                        </li>
                        <li>
                          <i className="ti-check"></i> Modern equipment and
                          technology
                        </li>
                        <li>
                          <i className="ti-check"></i> On-time project delivery
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="benefits-list">
                      <ul>
                        <li>
                          <i className="ti-check"></i> Cost-effective solutions
                        </li>
                        <li>
                          <i className="ti-check"></i> 24/7 customer support
                        </li>
                        <li>
                          <i className="ti-check"></i> Safety and compliance
                        </li>
                        <li>
                          <i className="ti-check"></i> Sustainable practices
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="row mt-50">
            <div className="col-lg-12">
              <div className="service-details-pricing">
                <h4>Pricing Plans</h4>
                <div className="row">
                  <div className="col-lg-4 col-md-4">
                    <div className="single-price text-center">
                      <div className="price-header">
                        <h5>Basic</h5>
                        <h2>$5,000</h2>
                        <span>per project</span>
                      </div>
                      <div className="price-body">
                        <ul>
                          <li>Basic engineering</li>
                          <li>2 weeks duration</li>
                          <li>Standard support</li>
                          <li>Basic documentation</li>
                        </ul>
                      </div>
                      <div className="price-footer">
                        <a href="#" className="btn">
                          Choose Plan
                        </a>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-4 col-md-4">
                    <div className="single-price text-center">
                      <div className="price-header">
                        <h5>Standard</h5>
                        <h2>$10,000</h2>
                        <span>per project</span>
                      </div>
                      <div className="price-body">
                        <ul>
                          <li>Advanced engineering</li>
                          <li>1 month duration</li>
                          <li>Priority support</li>
                          <li>Detailed documentation</li>
                        </ul>
                      </div>
                      <div className="price-footer">
                        <a href="#" className="btn">
                          Choose Plan
                        </a>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-4 col-md-4">
                    <div className="single-price text-center">
                      <div className="price-header">
                        <h5>Premium</h5>
                        <h2>$20,000</h2>
                        <span>per project</span>
                      </div>
                      <div className="price-body">
                        <ul>
                          <li>Complete engineering</li>
                          <li>3 months duration</li>
                          <li>24/7 support</li>
                          <li>Full documentation</li>
                        </ul>
                      </div>
                      <div className="price-footer">
                        <a href="#" className="btn">
                          Choose Plan
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="row mt-50">
            <div className="col-lg-12">
              <div className="service-details-navigation">
                <div className="row">
                  <div className="col-lg-6">
                    <div className="prev-service">
                      <a href="/services-details/building-construction">
                        <i className="ti-arrow-left"></i>
                        <div className="service-nav-text">
                          <h5>Previous Service</h5>
                          <p>Building Construction</p>
                        </div>
                      </a>
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="next-service text-right">
                      <a href="/services-details/architecture-design">
                        <div className="service-nav-text">
                          <h5>Next Service</h5>
                          <p>Architecture Design</p>
                        </div>
                        <i className="ti-arrow-right"></i>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Service Details End */}
    </>
  );
};

export default ServiceDetails;
