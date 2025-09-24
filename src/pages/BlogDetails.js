// src/pages/BlogDetails.js
import React from "react";
import { useParams } from "react-router-dom";
import "../css/blog-details.css"; // Assuming you create this CSS file

const BlogDetails = () => {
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
                <h2>Blog Details</h2>
                <div className="breadcrumb-menu">
                  <nav aria-label="breadcrumb">
                    <ol className="breadcrumb justify-content-center">
                      <li className="breadcrumb-item">
                        <a href="/">Home</a>
                      </li>
                      <li className="breadcrumb-item">
                        <a href="/blog">Blog</a>
                      </li>
                      <li
                        className="breadcrumb-item active"
                        aria-current="page"
                      >
                        Blog Details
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

      {/* Blog Area Start */}
      <section className="blog-area section-padding30">
        <div className="container">
          <div className="row">
            <div className="col-lg-8">
              <div className="blog-details">
                {/* single-news */}
                <div className="single-news mb-30">
                  <div className="news-img">
                    <img src="images/david_1.png" alt="" />
                    <div className="news-date text-center">
                      <span>24</span>
                      <p>Now</p>
                    </div>
                  </div>
                  <div className="news-caption">
                    <ul className="david-info">
                      <li> |     Properties</li>
                    </ul>
                    <h2>Footprints in Time is perfect House in Kurashiki</h2>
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
                    <p>
                      Mollit anim laborum.Dvcuis aute iruxvfg dhjkolohr in re
                      voluptate velit esscillumlore eu quife nrulla parihatur.
                      Excghcepteur sfwsignjnt occa cupidatat non aute iruxvfg
                      dhjinulpadeserunt mollitemnth incididbnt ut;o5tu layjobore
                      mofllit anim.
                    </p>
                  </div>
                </div>

                {/* Author */}
                <div className="blog-author mb-90">
                  <div className="media">
                    <img src="images/author.png" alt="" />
                    <div className="media-body">
                      <a href="#">
                        <h4>Ethan Welch</h4>
                      </a>
                      <p>
                        Mollit anim laborum.Dvcuis aute iruxvfg dhjkolohr in re
                        voluptate velit esscillumlore eu quife nrulla parihatur.
                        Excghcepteur sfwsignjnt occa cupidatat non aute iruxvfg
                        dhjinulpadeserunt mollitemnth incididbnt ut;o5tu
                        layjobore mofllit anim.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Comments */}
                <div className="comments-area mb-50">
                  <h3>Comments (03)</h3>
                  <div className="comment-list">
                    <div className="single-comment justify-content-between d-flex">
                      <div className="user justify-content-between d-flex">
                        <div className="thumb">
                          <img src="images/comment_1.png" alt="" />
                        </div>
                        <div className="desc">
                          <div className="d-flex justify-content-between">
                            <div className="d-flex align-items-center">
                              <h5>
                                <a href="#">Emilly Blunt</a>
                              </h5>
                              <p className="date">
                                December 4, 2023 at 3:12 pm
                              </p>
                            </div>
                            <div className="reply-btn">
                              <a href="#" className="btn-reply text-uppercase">
                                reply
                              </a>
                            </div>
                          </div>
                          <p className="comment">
                            Mollit anim laborum.Dvcuis aute iruxvfg dhjkolohr in
                            re voluptate velit esscillumlore eu quife nrulla
                            parihatur. Excghcepteur sfwsignjnt occa cupidatat
                            non aute iruxvfg dhjinulpadeserunt mollitemnth
                            incididbnt ut;o5tu layjobore mofllit anim.
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="single-comment justify-content-between d-flex">
                      <div className="user justify-content-between d-flex">
                        <div className="thumb">
                          <img src="images/comment_2.png" alt="" />
                        </div>
                        <div className="desc">
                          <div className="d-flex justify-content-between">
                            <div className="d-flex align-items-center">
                              <h5>
                                <a href="#">John Doe</a>
                              </h5>
                              <p className="date">
                                December 4, 2023 at 3:12 pm
                              </p>
                            </div>
                            <div className="reply-btn">
                              <a href="#" className="btn-reply text-uppercase">
                                reply
                              </a>
                            </div>
                          </div>
                          <p className="comment">
                            Mollit anim laborum.Dvcuis aute iruxvfg dhjkolohr in
                            re voluptate velit esscillumlore eu quife nrulla
                            parihatur. Excghcepteur sfwsignjnt occa cupidatat
                            non aute iruxvfg dhjinulpadeserunt mollitemnth
                            incididbnt ut;o5tu layjobore mofllit anim.
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="single-comment justify-content-between d-flex">
                      <div className="user justify-content-between d-flex">
                        <div className="thumb">
                          <img src="images/comment_3.png" alt="" />
                        </div>
                        <div className="desc">
                          <div className="d-flex justify-content-between">
                            <div className="d-flex align-items-center">
                              <h5>
                                <a href="#">Maria Smith</a>
                              </h5>
                              <p className="date">
                                December 4, 2023 at 3:12 pm
                              </p>
                            </div>
                            <div className="reply-btn">
                              <a href="#" className="btn-reply text-uppercase">
                                reply
                              </a>
                            </div>
                          </div>
                          <p className="comment">
                            Mollit anim laborum.Dvcuis aute iruxvfg dhjkolohr in
                            re voluptate velit esscillumlore eu quife nrulla
                            parihatur. Excghcepteur sfwsignjnt occa cupidatat
                            non aute iruxvfg dhjinulpadeserunt mollitemnth
                            incididbnt ut;o5tu layjobore mofllit anim.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Comment Form */}
                <div className="comment-form">
                  <h4>Leave a Reply</h4>
                  <form action="#">
                    <div className="row">
                      <div className="col-12">
                        <div className="form-group">
                          <textarea
                            className="form-control w-100"
                            name="comment"
                            id="comment"
                            cols="30"
                            rows="9"
                            placeholder="Write Comment"
                          ></textarea>
                        </div>
                      </div>
                      <div className="col-sm-6">
                        <div className="form-group">
                          <input
                            className="form-control"
                            name="name"
                            id="name"
                            type="text"
                            placeholder="Name"
                          />
                        </div>
                      </div>
                      <div className="col-sm-6">
                        <div className="form-group">
                          <input
                            className="form-control"
                            name="email"
                            id="email"
                            type="email"
                            placeholder="Email"
                          />
                        </div>
                      </div>
                      <div className="col-12">
                        <div className="form-group">
                          <input
                            className="form-control"
                            name="website"
                            id="website"
                            type="text"
                            placeholder="Website"
                          />
                        </div>
                      </div>
                    </div>
                    <div className="form-group">
                      <button
                        type="submit"
                        className="button button-contactForm boxed-btn"
                      >
                        Send Message
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="blog-right-sidebar">
                {/* Recent Post */}
                <div className="recent-post mb-40">
                  <div className="section-tittle mb-30">
                    <h3>Recent Post</h3>
                  </div>
                  <div className="recent-post-list">
                    <div className="single-recent-post">
                      <div className="post-img">
                        <img src="images/recent1.jpg" alt="" />
                      </div>
                      <div className="post-cap">
                        <h4>
                          <a href="/blog/footprints-in-time">
                            Footprints in Time is perfect House in Kurashiki
                          </a>
                        </h4>
                        <p>24 Now</p>
                      </div>
                    </div>
                    <div className="single-recent-post">
                      <div className="post-img">
                        <img src="images/recent2.jpg" alt="" />
                      </div>
                      <div className="post-cap">
                        <h4>
                          <a href="/blog/modern-design">
                            Modern Design Solutions
                          </a>
                        </h4>
                        <p>24 Now</p>
                      </div>
                    </div>
                    <div className="single-recent-post">
                      <div className="post-img">
                        <img src="images/recent3.jpg" alt="" />
                      </div>
                      <div className="post-cap">
                        <h4>
                          <a href="/blog/sustainable-building">
                            Sustainable Building Practices
                          </a>
                        </h4>
                        <p>24 Now</p>
                      </div>
                    </div>
                  </div>
                </div>
                {/* Categories */}
                <div className="categories mb-40">
                  <div className="section-tittle mb-30">
                    <h3>Categories</h3>
                  </div>
                  <div className="categories-list">
                    <ul>
                      <li>
                        <a href="#">Construction</a>
                      </li>
                      <li>
                        <a href="#">Building</a>
                      </li>
                      <li>
                        <a href="#">Architecture</a>
                      </li>
                      <li>
                        <a href="#">Interior Design</a>
                      </li>
                      <li>
                        <a href="#">Planning</a>
                      </li>
                    </ul>
                  </div>
                </div>
                {/* Tags */}
                <div className="tags mb-40">
                  <div className="section-tittle mb-30">
                    <h3>Popular Tags</h3>
                  </div>
                  <div className="tags-list">
                    <a href="#">Construction</a>
                    <a href="#">Design</a>
                    <a href="#">Building</a>
                    <a href="#">Architecture</a>
                    <a href="#">Interior</a>
                    <a href="#">Planning</a>
                    <a href="#">Renovation</a>
                    <a href="#">House</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Blog Area End */}
    </>
  );
};

export default BlogDetails;
