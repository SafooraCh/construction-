// src/components/Footer.js
import React from "react";
import { Link } from "react-router-dom";
import "../css/footer.css";
const Footer = () => {
  return (
    <footer>
      <div className="footer-main">
        <div className="footer-area footer-padding">
          <div className="container">
            <div className="row justify-content-between">
              <div className="col-lg-4 col-md-4 col-sm-8">
                <div className="single-footer-caption mb-30">
                  <div className="footer-logo">
                    <Link to="/">
                      <img src="images/logo2_footer.png" alt="" />
                    </Link>
                  </div>
                  <div className="footer-tittle">
                    <div className="footer-pera">
                      <p className="info1">
                        Lorem ipsum dolor sit amet, consectetur adipisicing elit
                        sed do eiusmod tempor incididunt ut labore.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-2 col-md-4 col-sm-5">
                <div className="single-footer-caption mb-50">
                  <div className="footer-tittle">
                    <h4>Quick Links</h4>
                    <ul>
                      <li>
                        <Link to="/about">About</Link>
                      </li>
                      <li>
                        <Link to="/services">Services</Link>
                      </li>
                      <li>
                        <Link to="/projects">Projects</Link>
                      </li>
                      <li>
                        <Link to="/contact">Contact Us</Link>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-md-4 col-sm-7">
                <div className="single-footer-caption mb-50">
                  <div className="footer-tittle">
                    <h4>Contact</h4>
                    <div className="footer-pera">
                      <p className="info1">
                        198 West 21th Street, Suite 721 New York, NY 10010
                      </p>
                    </div>
                    <ul>
                      <li>Phone: +95 (0) 123 456 789</li>
                      <li>Cell: +95 (0) 123 456 789</li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-md-6 col-sm-8">
                <div className="single-footer-caption mb-50">
                  <div className="footer-form">
                    <div>
                      <form>
                        <input type="email" placeholder="Email Address" />
                        <div className="form-icon">
                          <button
                            type="submit"
                            className="email_icon newsletter-submit button-contactForm"
                          >
                            SIGN UP
                          </button>
                        </div>
                      </form>
                    </div>
                  </div>
                  <div className="map-footer">
                    <img src="images/map-footer.png" alt="" />
                  </div>
                </div>
              </div>
            </div>
            <div className="row align-items-center">
              <div className="col-xl-12">
                <div className="footer-copy-right">
                  <p>
                    Copyright ©{new Date().getFullYear()} All rights reserved |
                    This template is made with
                    <i className="fa fa-heart" aria-hidden="true"></i> by{" "}
                    <a href="https://colorlib.com" target="_blank">
                      Colorlib
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
