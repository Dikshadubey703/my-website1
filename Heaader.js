import React from "react";
import './Style.css'

function Heaader() {
  return (
    <>
      <header className="navigationbar">

        <div className="nav-left">
          <div className="logo">BlissfulBite</div>
        </div>

        <nav className="nav-center">

          <a href="#home">Home</a>

          <div className="dropdown">
            <span className="drop-btn">Products ▾</span>

            <div className="dropdown-content">
              <a href="/cakes">Cakes</a>
              <a href="/breads">Breads</a>
              <a href="/pastries">Pastries</a>
              <a href="/cookies">Cookies</a>
              <a href="/brownies">Brownies</a>
              <a href="/custom-cakes">Custom Cakes</a>
              <a href="/easter-special">Easter Special</a>
              <a href="/tea-cakes">Tea Cakes</a>
              <a href="/chocolates">Chocolates</a>
              <a href="/beverages">Beverages</a>
            </div>
          </div>

          <div className="dropdown">
            <span className="drop-btn">Gifting</span>
            <div className="dropdown-content">
              <a href="/festive-hampers">Festive Hampers</a>
              <a href="/mini-treat-boxes">Mini Treat Boxes</a>
              <a href="/chocolate-boxes">Chocolate Boxes</a>
              <a href="/gift-hampers">Gift Hampers</a>
            </div>
          </div>

          <div className="dropdown">
            <span className="drop-btn">Speciality Cakes</span>
            <div className="dropdown-content">
              <a href="/blissful-classic-cakes">Blissful Classic Cakes</a>
            </div>
          </div>

          <a href="#findus">Find Us</a>
          <a href="#contact">Contact Us</a>

        </nav>

       <div className="nav-right">

      {/* Search Bar */}
      <div className="search-box">
        <input type="text" placeholder="Search cakes..." />
        <span className="search-icon">
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
</span>
      </div>

      {/* Login / Signup */}
     <div className="auth-links">
      <div className="auth-icon">
       👤
      </div>
     </div>

      {/* Order Button */}
     <button className="order-btn">Order Online</button>
   </div>

   </header>
    </>
  );
}

export default Heaader;