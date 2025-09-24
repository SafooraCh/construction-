// src/pages/Blog.js
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "../css/blog.css";
const Blog = () => {
  const [isLoading, setIsLoading] = useState(true);

  // Simulate loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  // Blog posts data
  const blogPosts = [
    {
      id: 1,
      title: "Footprints in Time is perfect House in Kurashiki",
      excerpt:
        "Mollit anim laborum.Dvcuis aute iruxvfg dhjkolohr in re voluptate velit esscillumlore eu quife nrulla parihatur. Excghcepteur sfwsignjnt occa cupidatat non aute iruxvfg dhjinulpadeserunt mollitemnth incididbnt ut;o5tu layjobore mofllit anim.",
      date: "24",
      month: "Now",
      category: "Properties",
      image: "images/david_1.png",
    },
    {
      id: 2,
      title: "Footprints in Time is perfect House in Kurashiki",
      excerpt:
        "Mollit anim laborum.Dvcuis aute iruxvfg dhjkolohr in re voluptate velit esscillumlore eu quife nrulla parihatur. Excghcepteur sfwsignjnt occa cupidatat non aute iruxvfg dhjinulpadeserunt mollitemnth incididbnt ut;o5tu layjobore mofllit anim.",
      date: "24",
      month: "Now",
      category: "Properties",
      image: "images/david_2.png",
    },
    {
      id: 3,
      title: "Footprints in Time is perfect House in Kurashiki",
      excerpt:
        "Mollit anim laborum.Dvcuis aute iruxvfg dhjkolohr in re voluptate velit esscillumlore eu quife nrulla parihatur. Excghcepteur sfwsignjnt occa cupidatat non aute iruxvfg dhjinulpadeserunt mollitemnth incididbnt ut;o5tu layjobore mofllit anim.",
      date: "24",
      month: "Now",
      category: "Properties",
      image: "images/david_3.png",
    },
    {
      id: 4,
      title: "Footprints in Time is perfect House in Kurashiki",
      excerpt:
        "Mollit anim laborum.Dvcuis aute iruxvfg dhjkolohr in re voluptate velit esscillumlore eu quife nrulla parihatur. Excghcepteur sfwsignjnt occa cupidatat non aute iruxvfg dhjinulpadeserunt mollitemnth incididbnt ut;o5tu layjobore mofllit anim.",
      date: "24",
      month: "Now",
      category: "Properties",
      image: "images/david_4.png",
    },
  ];

  // Recent posts data
  const recentPosts = [
    {
      id: 1,
      title: "Footprints in Time is perfect House in Kurashiki",
      date: "24 Now",
      image: "images/recent1.jpg",
    },
    {
      id: 2,
      title: "Footprints in Time is perfect House in Kurashiki",
      date: "24 Now",
      image: "images/recent2.jpg",
    },
    {
      id: 3,
      title: "Footprints in Time is perfect House in Kurashiki",
      date: "24 Now",
      image: "images/recent3.jpg",
    },
  ];

  // Categories data
  const categories = [
    "Construction",
    "Building",
    "Architecture",
    "Interior Design",
    "Planning",
  ];

  // Tags data
  const tags = [
    "Construction",
    "Design",
    "Building",
    "Architecture",
    "Interior",
    "Planning",
    "Renovation",
    "House",
  ];

  return (
    <div className="blog-page">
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
                <h2>Our Blog</h2>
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
                        Our Blog
                      </li>
                    </ol>
                  </nav>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Blog Area */}
      <section className="blog-area section-padding30">
        <div className="container">
          <div className="row">
            {/* Main Blog Content */}
            <div className="col-lg-8">
              <div className="blog-left-sidebar">
                <div className="blog-details">
                  {blogPosts.map((post) => (
                    <div key={post.id} className="single-news mb-30">
                      <div className="news-img">
                        <img src={post.image} alt={post.title} />
                        <div className="news-date text-center">
                          <span>{post.date}</span>
                          <p>{post.month}</p>
                        </div>
                      </div>
                      <div className="news-caption">
                        <ul className="david-info">
                          <li> | {post.category}</li>
                        </ul>
                        <h2>
                          <Link to={`/single-blog/${post.id}`}>
                            {post.title}
                          </Link>
                        </h2>
                        <p>{post.excerpt}</p>
                        <Link to={`/single-blog/${post.id}`} className="d-btn">
                          Read more »
                        </Link>
                      </div>
                    </div>
                  ))}

                  {/* Pagination */}
                  <div className="pagination-area text-center">
                    <div className="pagination">
                      <ul>
                        <li>
                          <a href="#">1</a>
                        </li>
                        <li>
                          <a href="#">2</a>
                        </li>
                        <li>
                          <a href="#">
                            <i className="ti-angle-right"></i>
                          </a>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Blog Sidebar */}
            <div className="col-lg-4">
              <div className="blog-right-sidebar">
                {/* Recent Post */}
                <div className="recent-post mb-40">
                  <div className="section-tittle mb-30">
                    <h3>Recent Post</h3>
                  </div>
                  <div className="recent-post-list">
                    {recentPosts.map((post) => (
                      <div key={post.id} className="single-recent-post">
                        <div className="post-img">
                          <img src={post.image} alt={post.title} />
                        </div>
                        <div className="post-cap">
                          <h4>
                            <Link to={`/single-blog/${post.id}`}>
                              {post.title}
                            </Link>
                          </h4>
                          <p>{post.date}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Categories */}
                <div className="categories mb-40">
                  <div className="section-tittle mb-30">
                    <h3>Categories</h3>
                  </div>
                  <div className="categories-list">
                    <ul>
                      {categories.map((category, index) => (
                        <li key={index}>
                          <Link
                            to={`/blog/category/${category
                              .toLowerCase()
                              .replace(" ", "-")}`}
                          >
                            {category}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Tags */}
                <div className="tags mb-40">
                  <div className="section-tittle mb-30">
                    <h3>Popular Tags</h3>
                  </div>
                  <div className="tags-list">
                    {tags.map((tag, index) => (
                      <Link
                        key={index}
                        to={`/blog/tag/${tag.toLowerCase().replace(" ", "-")}`}
                      >
                        {tag}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;
