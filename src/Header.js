import React from "react";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <>
      <div className="hero_area">
        <header className="header_section">
          <div className="container-fluid">
            <nav className="navbar navbar-expand-lg custom_nav-container">

              {/* LOGO */}
              <Link className="navbar-brand" to="/">
                <img src="assest/images/logo.png" alt="" />
                <span>Lodge</span>
              </Link>

              <button
                className="navbar-toggler"
                type="button"
                data-toggle="collapse"
                data-target="#navbarSupportedContent"
              >
                <span className="navbar-toggler-icon"></span>
              </button>

              <div className="collapse navbar-collapse" id="navbarSupportedContent">
                <div className="d-flex ml-auto flex-column flex-lg-row align-items-center">

                  {/* NAVBAR */}
                  <ul className="navbar-nav">
                    <li className="nav-item active">
                      <Link className="nav-link" to="/home">Home</Link>
                    </li>

                    <li className="nav-item">
                      <Link className="nav-link" to="/about">About</Link>
                    </li>

                    <li className="nav-item">
                      <Link className="nav-link" to="/jewellery">Jewellery</Link>
                    </li>

                    <li className="nav-item">
                      <Link className="nav-link" to="/contact">Contact</Link>
                    </li>

                    <li className="nav-item">
                      <Link className="nav-link" to="/login">Login</Link>
                    </li>
                  </ul>

                </div>

                {/* CART */}
                <div className="quote_btn-container">
                  <Link to="/cart">
                    <img src="assest/images/cart.png" alt="" />
                    <div className="cart_number"></div>
                  </Link>

                  <form className="form-inline">
                    <button
                      className="btn my-2 my-sm-0 nav_search-btn"
                      type="submit"
                    ></button>
                  </form>
                </div>

              </div>
            </nav>
          </div>
        </header>

        {/* SLIDER SECTION */}
        <section className="slider_section position-relative">
          <div className="design-box">
            <img src="assest/images/design-1.png" alt="" />
          </div>

          <div className="container">
            <div className="carousel-inner">

              <div className="carousel-item active">
                <div className="row">

                  <div className="col-md-6">
                    <div className="detail_box">
                      <h2>
                        <span>New Collection</span>
                        <hr />
                      </h2>

                      <h1>Jewellery</h1>

                      <p>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit.
                      </p>

                      <div>
                        <Link to="/shop">Shop Now</Link>
                      </div>
                    </div>
                  </div>

                  <div className="col-md-6">
                    <div className="img-box">
                      <img src="assest/images/hero.jpg" alt="" />
                    </div>
                  </div>

                </div>
              </div>

            </div>
          </div>
        </section>

      </div>

      {/* ITEMS SECTION */}
      <div className="item_section layout_padding2">
        <div className="container">
          <div className="item_container">

            <div className="box">
              <div className="price">
                <h6>Best PRICE</h6>
              </div>
              <div className="img-box">
                <img src="assest/images/earrings.png" alt="" />
              </div>
              <div className="name">
                <h5>Bracelet</h5>
              </div>
            </div>

            <div className="box">
              <div className="price">
                <h6>Best PRICE</h6>
              </div>
              <div className="img-box">
                <img src="assest/images/multiplejewellery.png" alt="" />
              </div>
              <div className="name">
                <h5>Ring</h5>
              </div>
            </div>

            <div className="box">
              <div className="price">
                <h6>Best PRICE</h6>
              </div>
              <div className="img-box">
                <img src="assest/images/nacklace.png" alt="" />
              </div>
              <div className="name">
                <h5>Earrings</h5>
              </div>
            </div>

          </div>
        </div>
      </div>
    </>
  );
};

export default Header;