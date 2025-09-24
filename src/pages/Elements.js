// src/pages/Elements.js
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const Elements = () => {
  const [isLoading, setIsLoading] = useState(true);

  // Simulate loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="elements-page">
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
                <h2>Elements</h2>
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
                        Elements
                      </li>
                    </ol>
                  </nav>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Elements Area */}
      <div className="elements-area section-padding30">
        <div className="container">
          {/* Section Tittle */}
          <div className="row">
            <div className="col-lg-12">
              <div className="section-tittle mb-55">
                <div className="front-text">
                  <h2>Elements</h2>
                </div>
                <span className="back-text">UI Elements</span>
              </div>
            </div>
          </div>

          {/* Button Area */}
          <div className="button-area mb-60">
            <div className="row">
              <div className="col-lg-12">
                <h3>Buttons</h3>
              </div>
              <div className="col-lg-12">
                <div className="button-group">
                  <Link to="#" className="btn">
                    Default
                  </Link>
                  <Link to="#" className="btn red-btn">
                    Red Button
                  </Link>
                  <Link to="#" className="btn red-btn2">
                    Red Button 2
                  </Link>
                  <Link to="#" className="btn white-btn">
                    White Button
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Form Area */}
          <div className="form-area mb-60">
            <div className="row">
              <div className="col-lg-12">
                <h3>Form Elements</h3>
              </div>
              <div className="col-lg-12">
                <form action="#">
                  <div className="row">
                    <div className="col-lg-6">
                      <div className="form-group">
                        <label htmlFor="exampleInputEmail1">
                          Email address
                        </label>
                        <input
                          type="email"
                          className="form-control"
                          id="exampleInputEmail1"
                          aria-describedby="emailHelp"
                          placeholder="Enter email"
                        />
                        <small id="emailHelp" className="form-text text-muted">
                          We'll never share your email with anyone else.
                        </small>
                      </div>
                    </div>
                    <div className="col-lg-6">
                      <div className="form-group">
                        <label htmlFor="exampleInputPassword1">Password</label>
                        <input
                          type="password"
                          className="form-control"
                          id="exampleInputPassword1"
                          placeholder="Password"
                        />
                      </div>
                    </div>
                    <div className="col-lg-12">
                      <div className="form-group">
                        <label htmlFor="exampleFormControlTextarea1">
                          Example textarea
                        </label>
                        <textarea
                          className="form-control"
                          id="exampleFormControlTextarea1"
                          rows="3"
                        ></textarea>
                      </div>
                    </div>
                    <div className="col-lg-6">
                      <div className="form-group">
                        <label htmlFor="exampleFormControlSelect1">
                          Example select
                        </label>
                        <select
                          className="form-control"
                          id="exampleFormControlSelect1"
                        >
                          <option>1</option>
                          <option>2</option>
                          <option>3</option>
                          <option>4</option>
                          <option>5</option>
                        </select>
                      </div>
                    </div>
                    <div className="col-lg-6">
                      <div className="form-group">
                        <label htmlFor="exampleFormControlSelect2">
                          Example multiple select
                        </label>
                        <select
                          multiple
                          className="form-control"
                          id="exampleFormControlSelect2"
                        >
                          <option>1</option>
                          <option>2</option>
                          <option>3</option>
                          <option>4</option>
                          <option>5</option>
                        </select>
                      </div>
                    </div>
                    <div className="col-lg-12">
                      <div className="form-group">
                        <div className="form-check">
                          <input
                            type="checkbox"
                            className="form-check-input"
                            id="exampleCheck1"
                          />
                          <label
                            className="form-check-label"
                            htmlFor="exampleCheck1"
                          >
                            Check me out
                          </label>
                        </div>
                      </div>
                    </div>
                    <div className="col-lg-12">
                      <button type="submit" className="btn">
                        Submit
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>

          {/* Progress Area */}
          <div className="progress-area mb-60">
            <div className="row">
              <div className="col-lg-12">
                <h3>Progress Bars</h3>
              </div>
              <div className="col-lg-12">
                <div className="single-progress mb-20">
                  <div className="progress">
                    <div
                      className="progress-bar"
                      role="progressbar"
                      style={{ width: "25%" }}
                      aria-valuenow="25"
                      aria-valuemin="0"
                      aria-valuemax="100"
                    >
                      25%
                    </div>
                  </div>
                </div>
                <div className="single-progress mb-20">
                  <div className="progress">
                    <div
                      className="progress-bar bg-success"
                      role="progressbar"
                      style={{ width: "50%" }}
                      aria-valuenow="50"
                      aria-valuemin="0"
                      aria-valuemax="100"
                    >
                      50%
                    </div>
                  </div>
                </div>
                <div className="single-progress mb-20">
                  <div className="progress">
                    <div
                      className="progress-bar bg-info"
                      role="progressbar"
                      style={{ width: "75%" }}
                      aria-valuenow="75"
                      aria-valuemin="0"
                      aria-valuemax="100"
                    >
                      75%
                    </div>
                  </div>
                </div>
                <div className="single-progress">
                  <div className="progress">
                    <div
                      className="progress-bar bg-warning"
                      role="progressbar"
                      style={{ width: "100%" }}
                      aria-valuenow="100"
                      aria-valuemin="0"
                      aria-valuemax="100"
                    >
                      100%
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Alert Area */}
          <div className="alert-area mb-60">
            <div className="row">
              <div className="col-lg-12">
                <h3>Alerts</h3>
              </div>
              <div className="col-lg-12">
                <div className="alert alert-primary" role="alert">
                  This is a primary alert—check it out!
                </div>
                <div className="alert alert-secondary" role="alert">
                  This is a secondary alert—check it out!
                </div>
                <div className="alert alert-success" role="alert">
                  This is a success alert—check it out!
                </div>
                <div className="alert alert-danger" role="alert">
                  This is a danger alert—check it out!
                </div>
                <div className="alert alert-warning" role="alert">
                  This is a warning alert—check it out!
                </div>
                <div className="alert alert-info" role="alert">
                  This is a info alert—check it out!
                </div>
                <div className="alert alert-light" role="alert">
                  This is a light alert—check it out!
                </div>
                <div className="alert alert-dark" role="alert">
                  This is a dark alert—check it out!
                </div>
              </div>
            </div>
          </div>

          {/* Card Area */}
          <div className="card-area mb-60">
            <div className="row">
              <div className="col-lg-12">
                <h3>Cards</h3>
              </div>
              <div className="col-lg-4 col-md-6">
                <div className="card">
                  <img
                    src="https://via.placeholder.com/400x200"
                    className="card-img-top"
                    alt="Card image"
                  />
                  <div className="card-body">
                    <h5 className="card-title">Card title</h5>
                    <p className="card-text">
                      Some quick example text to build on the card title and
                      make up the bulk of the card's content.
                    </p>
                    <Link to="#" className="btn">
                      Go somewhere
                    </Link>
                  </div>
                </div>
              </div>
              <div className="col-lg-4 col-md-6">
                <div className="card">
                  <img
                    src="https://via.placeholder.com/400x200"
                    className="card-img-top"
                    alt="Card image"
                  />
                  <div className="card-body">
                    <h5 className="card-title">Card title</h5>
                    <p className="card-text">
                      Some quick example text to build on the card title and
                      make up the bulk of the card's content.
                    </p>
                    <Link to="#" className="btn">
                      Go somewhere
                    </Link>
                  </div>
                </div>
              </div>
              <div className="col-lg-4 col-md-6">
                <div className="card">
                  <img
                    src="https://via.placeholder.com/400x200"
                    className="card-img-top"
                    alt="Card image"
                  />
                  <div className="card-body">
                    <h5 className="card-title">Card title</h5>
                    <p className="card-text">
                      Some quick example text to build on the card title and
                      make up the bulk of the card's content.
                    </p>
                    <Link to="#" className="btn">
                      Go somewhere
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Table Area */}
          <div className="table-area mb-60">
            <div className="row">
              <div className="col-lg-12">
                <h3>Tables</h3>
              </div>
              <div className="col-lg-12">
                <div className="table-responsive">
                  <table className="table">
                    <thead>
                      <tr>
                        <th scope="col">#</th>
                        <th scope="col">First</th>
                        <th scope="col">Last</th>
                        <th scope="col">Handle</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">1</th>
                        <td>Mark</td>
                        <td>Otto</td>
                        <td>@mdo</td>
                      </tr>
                      <tr>
                        <th scope="row">2</th>
                        <td>Jacob</td>
                        <td>Thornton</td>
                        <td>@fat</td>
                      </tr>
                      <tr>
                        <th scope="row">3</th>
                        <td>Larry</td>
                        <td>the Bird</td>
                        <td>@twitter</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>

          {/* Pagination Area */}
          <div className="pagination-area mb-60">
            <div className="row">
              <div className="col-lg-12">
                <h3>Pagination</h3>
              </div>
              <div className="col-lg-12">
                <nav aria-label="Page navigation example">
                  <ul className="pagination">
                    <li className="page-item">
                      <Link className="page-link" to="#">
                        Previous
                      </Link>
                    </li>
                    <li className="page-item">
                      <Link className="page-link" to="#">
                        1
                      </Link>
                    </li>
                    <li className="page-item">
                      <Link className="page-link" to="#">
                        2
                      </Link>
                    </li>
                    <li className="page-item">
                      <Link className="page-link" to="#">
                        3
                      </Link>
                    </li>
                    <li className="page-item">
                      <Link className="page-link" to="#">
                        Next
                      </Link>
                    </li>
                  </ul>
                </nav>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Elements;
