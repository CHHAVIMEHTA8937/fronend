import React from "react";
import { Link } from "react-router-dom";

const Main = () => {
  return (
    <>
      {/* ABOUT */}
      <section className="about_section layout_padding2-top layout_padding-bottom">
        <div className="design-box">
          <img src="assest/images/design-2.png" alt="" />
        </div>

        <div className="container">
          <div className="row">

            <div className="col-md-6">
              <div className="detail-box">
                <div className="heading_container">
                  <h2>About Jewellery Shop</h2>
                </div>

                <p>
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                </p>

                <div>
                  <Link to="/about">Read More</Link>
                </div>
              </div>
            </div>

            <div className="col-md-6">
              <div className="img-box">
                <img src="assest/images/about.jpg" alt="" />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* PRICE */}
      <section className="price_section layout_padding">
        <div className="container">
          <div className="heading_container">
            <h2>Our Jewellery Price</h2>
          </div>

          <div className="price_container">

            <div className="box">
              <h6>Earings</h6>
              <img src="assest/images/earrings.jpg" alt="" />
              <h5>$1000</h5>
              <Link to="/buy">Buy Now</Link>
            </div>

            <div className="box">
              <h6>Multiple Jewellery</h6>
              <img src="assest/images/multiplejewellery.png" alt="" />
              <h5>$10000</h5>
              <Link to="/buy">Buy Now</Link>
            </div>

            <div className="box">
              <h6>Necklace Set</h6>
              <img src="assest/images/nacklace.png" alt="" />
              <h5>$100000</h5>
              <Link to="/buy">Buy Now</Link>
            </div>

          </div>

          <div className="d-flex justify-content-center">
            <Link to="/shop" className="price_btn">See More</Link>
          </div>
        </div>
      </section>

      {/* RING */}
      <section className="ring_section layout_padding">
        <div className="design-box">
          <img src="assest/images/design-1.png" alt="" />
        </div>

        <div className="container">
          <div className="row">

            <div className="col-md-5">
              <h4>Special</h4>
              <h2>Wedding Ring</h2>
              <Link to="/buy">Buy Now</Link>
            </div>

            <div className="col-md-7">
              <img src="assest/images/ring.jpg" alt="" />
            </div>

          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="contact_section layout_padding">
        <div className="container">
          <h2>Contact Us</h2>

          <form>
            <input type="text" placeholder="Name" />
            <input type="email" placeholder="Email" />
            <input type="text" placeholder="Phone" />
            <input type="text" placeholder="Message" />
            <button>SEND</button>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <section className="info_section">
        <div className="container">

          <div className="info_logo">
            <Link to="/">
              <img src="assest/images/logo.png" alt="" />
              <span>Lodge</span>
            </Link>
          </div>

          <div className="info_social">
            <Link to="#"><img src="assest/images/fb.png" alt="" /></Link>
            <Link to="#"><img src="assest/images/twitter.png" alt="" /></Link>
            <Link to="#"><img src="assest/images/linkedin.png" alt="" /></Link>
            <Link to="#"><img src="assest/images/insta.png" alt="" /></Link>
          </div>

        </div>
      </section>
    </>
  );
};

export default Main;