import React from "react";

function FFooter() {
  return (
   <footer id="contact" className="footer">
   <div id="findus" className="footer-findus">
  <h4>Find Us</h4>
  <p>📍 BlissfulBite Bakery</p>
  <p>Nagpur, Maharashtra, India</p>

  <iframe src="https://www.google.com/maps?q=Nagpur&output=embed"
      width="100%"
      height="150"
      style={{ border: 0, borderRadius: "10px" }}
      allowFullScreen=""
      loading="lazy"
      >  </iframe>
</div>
  <div className="footer-top">

    {/* LOGO */}
    <div className="footer-col">
      <h2>BlissfulBite</h2>
      <p>Freshly baked happiness, delivered with love.</p>
    </div>

    {/* QUICK LINKS */}
    <div className="footer-col">
      <h4>Quick Links</h4>
      <a href="/our story">Our Story</a>
      <a href="/products">Products</a>
      <a href="/speciality">Speciality Cakes</a>
      <a href="/blogs">Blogs</a>
      <a href="/order here">Order Here :  </a>
    </div>

    {/* POLICIES */}
    <div className="footer-col">
      <h4>Policies</h4>
      <a href="/privacy policy">Privacy Policy</a>
      <a href="/refund policy">Refund Policy</a>
      <a href="/faqs">FAQs</a>
      <a href="/nutritional info ">Nutritional Info</a>
    </div>

    {/* CONTACT */}
    <div className="footer-col">
      <h4>Contact</h4>
      <p>📞 +91 1234567890</p>
      <p>✉️ contact@yourbakery.com</p>

      <div className="footer-socials">
        <span>IG</span>
        <span>FB</span>
        <span>YT</span>
      </div>
    </div>

    {/* NEWSLETTER */}
    <div className="footer-col">
      <h4>Newsletter</h4>
      <input type="email" placeholder="Enter email" />
      <button>Sign Up</button>
    </div>

  </div>
  <span class="zomato-badge">🍽️ Zomato</span>
<span class="swiggy-badge">🛵 Swiggy</span>

  {/* ORDER BAR */}
  <div className="order-bar">
    <button>Order Online</button>
  </div>

  {/* CITIES */}
  <div className="footer-cities">
    Delhi | Mumbai | Pune | Jaipur | Bangalore | Hyderabad | Chennai | Kolkata
  </div>

  {/* BOTTOM */}
  <div className="footer-bottom">
    © 2026 BlissfulBite. All rights reserved.
  </div>

</footer>
  );
}
 
export default FFooter;