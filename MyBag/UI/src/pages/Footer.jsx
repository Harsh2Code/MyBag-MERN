import React from 'react';
import { RiInstagramLine, RiTwitterXFill, RiLinkedinBoxLine, RiFacebookCircleLine } from "react-icons/ri";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container-fluid text-md-left mr-2 mb-0 ">
        <div className="row text-md-left" style={{ height: '30em', marginTop: '10em' }}>
          {/* About Section */}
          <div className="col-md-3 col-lg-4 col-xl-4">
            <h5 className="text-uppercase mb-4 fw-bold  font-weight-bold text-warning" style={{
              textDecorationColor: "rgba(222, 155, 0, 0.8)"
            }}>MyBag</h5>
            <p className='text-start'>
              MyBag is your one-stop shop for the latest fashion trends, quality products, and unbeatable prices. Shop with confidence and style.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-md-2 col-lg-2 col-xl-2">
            <h5 className="text-uppercase mb-4 font-weight-bold fw-bold  text-warning" style={{
              textDecorationColor: "rgba(222, 155, 0, 0.8)"
            }}>Quick Links</h5>
            <p><a href="/shop/listing" className="text-light" style={{ textDecoration: 'none' }}>Shop</a></p>
            <p><a href="/Shopping-View/orders" className="text-light" style={{ textDecoration: 'none' }}>Orders</a></p>
            <p><a href="/Shopping-View/account" className="text-light" style={{ textDecoration: 'none' }}>Account</a></p>
            <p><a href="/Shopping-View/contactus" className="text-light" style={{ textDecoration: 'none' }}>Contact Us</a></p>
          </div>

          {/* Contact Info */}
          <div className="col-md-4 col-lg-3 col-xl-3">
            <h5 className="text-uppercase mb-4 fw-bold  font-weight-bold text-warning" style={{
              textDecorationColor: "rgba(222, 155, 0, 0.8)"
            }}>Contact</h5>
            <p><span style={{ marginRight: '10px' }}></span> 123 Fashion St, Style City, USA</p>
            <p><span style={{ marginRight: '10px' }}></span> harshtco7@gmail.com</p>
            <p><span style={{ marginRight: '10px' }}></span> +91 95180 22917</p>
            <p><span style={{ marginRight: '10px' }}></span> +91 95180 22917</p>
          </div>

          {/* Social Media */}
          <div className="col-md-3 col-lg-4 col-xl-3">
            <h5 className="text-uppercase mb-4 fw-bold  font-weight-bold text-warning" style={{
              textDecorationColor: "rgba(222, 155, 0, 0.8)"
            }}>Follow Us</h5>
            <a href="https://facebook.com" className="text-light" style={{ fontSize: '1.5rem', textDecoration: 'none' }}>
              <span role="img" aria-label="Facebook"><RiFacebookCircleLine /></span>
            </a>
            <br />
            <a href="https://twitter.com" className="text-light" style={{ fontSize: '1.5rem', textDecoration: 'none' }}>
              <span role="img" aria-label="Twitter"><RiTwitterXFill /></span>
            </a>
            <br />
            <a href="https://instagram.com" className="text-light" style={{ fontSize: '1.5rem', textDecoration: 'none' }}>
              <span role="img" aria-label="Instagram"><RiInstagramLine /></span>
            </a>
            <br />
            <a href="https://linkedin.com" className="text-light" style={{ fontSize: '1.5rem', textDecoration: 'none' }}>
              <span role="img" aria-label="LinkedIn"><RiLinkedinBoxLine color='white' /></span>
            </a>
            <br />
          </div>
        </div>

        <hr className="mb-4 d-flex align-items-center" style={{ width: "100%" }} />
        <div className="row align-items-center">
          <div className="col-lg-5 col-lg-6">
            <p>© {new Date().getFullYear()} MyBag. All rights reserved.</p>
          </div>
          <div className="col-md-4 col-lg-4">
            <p className="text-end">Designed by MyBag Team</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
