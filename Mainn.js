import React from "react";
import huihui from "../images/huihui.webp"
import choco from "../images/choco.jpg"
import strawberry from "../images/strawberry.jpg"
import brownie from"../images/brownie.jpg"
import theo2 from "../images/theo2.png"
import cookies from "../images/cookies.jpg"
import teacake from "../images/tea-cake.jpg"
import haamper from "../images/haamper.jpg"
import cheese from "../images/cheese.jpg"
import fruit from "../images/fruit.jpg"
import cupcakes from "../images/cupcakes.jpg"
import pancake from "../images/pancake.jpg"
import donut from "../images/dounut.jpg"
import cakes from "../images/cakes.jpg"
import caramel from "../images/caramel.jpg"
import shakes from "../images/shakes.jpg"
import pastries from "../images/pastries.jpg"
import crosso from "../images/crosso.jpg"
import bread from "../images/bread.jpg"
import code from "../images/code.jpg"
import series from "../images/series.jpg"
import rass from "../images/rass.jpg"
import print1 from "../images/print1.jpg"
import print2 from "../images/print2.jpg"
import print3 from "../images/print3.jpg"
import print4 from "../images/print4.jpg"
import banner3 from "../images/banner3.jpg"
import red from "../images/red.jpg"
import print6 from "../images/print6.jpg"

import './Style.css';


function Hero() {
  return (
    <>
     <section id="home" className="hero-banner">
  <img src={series} alt="banner"/>

  <div className="hero-content">
    <h1>Indulge in heavenly cheesecakes</h1>
    <p>Handcrafted treats made with love</p>
    <button>Explore Now</button>
  </div>
  </section>
   {/* CARDS */}
   <section className="cards-section modern">

  <div className="section-header">
    <h2 className="section-title">Our Classics</h2>
    <p className="section-sub">Timeless favorites loved by everyone</p>
  </div>

  <div className="cards-wrapper">

    <div className="cards-grid">
<div className="card">
  <img src={strawberry} alt="Strawberry" />

  <div className="card-info">
    <span className="veg">🟢 Veg</span>
    <span className="ing">Vanilla • Cream • Strawberry</span>
  </div>

  <h3>Strawberry Pastry</h3>
  <p className="desc">Fresh & soft bites</p>
  <p className="price">₹650</p>
   <p className="rating">4.1 ⭐(1.7K Reviews)</p>
  <button>Order Now</button>
</div>

<div className="card">
  <img src={brownie} alt="Brownie" />

  <div className="card-info">
    <span className="nonveg">🔴 Non-Veg</span>
    <span className="ing">Egg • Cream • Chocolate</span>
  </div>

  <h3>Brownies</h3>
  <p className="desc">Fudgy & delicious</p>
  <p className="price">₹675</p>
  <p className="rating">4.5 ⭐ (1.4K Reviews)</p>
  <button>Order Now</button>
</div>

<div className="card">
  <img src={cookies} alt="Cookies" />

  <div className="card-info">
    <span className="veg">🟢 Veg</span>
    <span className="ing">Chocolate • Butter • Cocoa</span>
  </div>

  <h3>Cookies</h3>
  <p className="desc">Soft & tasty</p>
  <p className="price">₹825</p>
  <p className="rating">4.9 ⭐ (8.3K Reviews)</p>
  <button>Order Now</button>
</div>
      
  </div>
  </div>

</section>

<section className="offers-section">
<div className="offer-wrapper">
  <div className="offer-card">
    <div className="offer-text">
      <h2>15% OFF</h2>
      <p>
        Order online our exclusive line of chocolates & get 15% off.
      </p>
      <h4>CODE: CHOCO15</h4>
    </div>

    <div className="offer-image">
      <img src={code} alt="code" />
    </div>
  </div>

  <div className="offer-card">
    <div className="offer-text">
      <h2>10% OFF</h2>
      <p>
        Order online, use the below code & get 10% off.
      </p>
      <h4>CODE: ONLINE10</h4>
    </div>

    <div className="offer-image">
      <img src={bread} alt="Bread" />
    </div>
  </div>
</div>
</section>
{/* NEW LAUNCHES */}
<section className="new-launches">
  <h2>✨ New Launches</h2>

  <div className="launch-scroll">

    <div className="launch-card">
      <span className="new-badge">NEW</span>
      <img src={donut} alt="Donut" />
      <h3>Chocolate Donut</h3>
      <p>₹199</p>
      <button>Order Now</button>
    </div>

    <div className="launch-card">
      <span className="new-badge">NEW</span>
      <img src={caramel} alt="Caramel" />
      <h3>Caramel Cheese Cake</h3>
      <p>₹450</p>
      <button>Order Now</button>
    </div>

    <div className="launch-card">
      <span className="new-badge">NEW</span>
      <img src={shakes} alt="Shakes" />
      <h3>Hazelnut Shake</h3>
      <p>₹299</p>
      <button>Order Now</button>
    </div>

    <div className="launch-card">
      <span className="new-badge">NEW</span>
      <img src={cakes} alt="Cakes" />
      <h3>Bento Cake</h3>
      <p>₹299</p>
      <button>Order Now</button>
    </div>

     <div className="launch-card">
      <span className="new-badge">NEW</span>
      <img src={crosso} alt="Crosso" />
      <h3>Almond 
        chocolate Croissant
      </h3>
      <p>₹450</p>
      <button>Order Now</button>
    </div>

  </div>
</section>
<section className="promo-banner">

  <img src={banner3} alt="Promo Banner" />

  <div className="promo-content">
    <h2>Freshly Baked Happiness Delivered</h2>
    <p>Order your favorite treats now & enjoy exclusive offers!</p>
    <button>Explore Now</button>
  </div>

</section>
 <section className="feature-section">

  <div className="feature-text">
    <h2>Packed with love & all your favourites!</h2>

    <p>
      Now gift your loved ones our special hampers curated with our signature products.
    </p>

    {/* 🔥 NEW POINTS */}
    <ul className="feature-list">
      <li> Perfect for gifting</li>
      <li> Assorted premium desserts</li>
      <li> Handcrafted with love</li>
      <li> Customize your hamper</li>
    </ul>

    <button className="outline-btn">KNOW MORE</button>
  </div>

  <div className="feature-image">
    <img src={haamper} alt="Gift Hamper" />
  </div>

</section>
<section className="feature-section alt">

  {/* COLLAGE */}
  <div className="cake-collage">
    <img src={print1} className="c1" alt="" />
    <img src={print2} className="c2" alt="" />
    <img src={print3} className="c3" alt="" />
    <img src={print4} className="c4" alt="" />
    <img src={red} className="c5" alt=""/>
    <img src={print6} className="c7" alt="" />
  </div>

  {/* TEXT */}
  <div className="feature-text">
    <h2>Explore Our Delicious Cakes</h2>

    <p>
      From rich chocolate to fruity delights, discover a variety of handcrafted cakes made fresh every day.
    </p>

    <ul className="feature-list">
      <li>🎂 Wide range of flavours</li>
      <li>✨ Freshly baked daily</li>
      <li>🎉 Perfect for every occasion</li>
    </ul>

    <button className="outline-btn">EXPLORE NOW</button>
  </div>

</section>
   <section className="bestseller">
  <h2>Our Best-Sellers</h2>

  <div className="bestseller-container">
    <div className="bestseller-grid">

      <div className="card">
        <img src={cupcakes} alt="" />
        <h3>Cup Cake</h3>
        <p className="desc">Soft & creamy delight</p>
        <p className="price">250</p>
        <button>Order Now</button>
      </div>

      <div className="card">
        <img src={fruit} alt="" />
        <h3>Fruit Cake</h3>
        <p className="desc">Loaded with fresh fruits</p>
        <p className="price">₹650</p>
        <button>Order Now</button>
      </div>

      <div className="card">
        <img src={pancake} alt="" />
        <h3>Pan Cake</h3>
        <p className="desc">Fluffy & buttery</p>
        <p className="price">₹375</p>
        <button>Order Now</button>
      </div>

      <div className="card">
        <img src={pastries} alt="Pastries" />
        <h3>Blueberry Pastries</h3>
        <p className="desc">Rich creamy taste</p>
        <p className="price">₹260</p>
        <button>Order Now</button>
      </div>

    </div>
  </div>
</section>
<section class="promise">
  <h2>Our Promise</h2>
  <p class="promise-sub">There’s no secret spell—only honest, hard work!</p>

  <div class="promise-row">

    <div class="promise-item">
      <span>⏰</span>
      <p>ON-TIME DELIVERY</p>
    </div>

    <div class="promise-item">
      <span>🎂</span>
      <p>500+ DESIGNS</p>
    </div>

    <div class="promise-item">
      <span>❤️</span>
      <p>2 CR+ ORDERS</p>
    </div>

    <div class="promise-item">
      <span>🍰</span>
      <p>BAKED FRESH</p>
    </div>

  </div>
  <section className="about-bakery">

  <h2>Food of The Gods, Freshly Baked!</h2>
  <p className="about-sub">
    Since 2004, we've been serving our guests the best quality treats,
    traditionally made and presented with care.
  </p>

  <div className="about-container">

    
    <div className="about-col">
      <div className="about-box">
        <h3>AUTHENTIC RECIPES</h3>
        <p>Our products are based on traditional home-style recipes using fresh ingredients.</p>
      </div>

      <div className="about-box">
        <h3>BAKED WITH LOVE</h3>
        <p>Our passion for baking is poured into every recipe, serving smiles on a plate everyday.</p>
      </div>
    </div>

    
    <div className="about-image">
      <img src={theo2} alt="Bakery Illustration"/>
    </div>

    
    <div className="about-col">
      <div className="about-box">
        <h3>COMMITTED TO QUALITY</h3>
        <p>From our ingredients to our kitchen operations & guest services, we always prioritize quality.</p>
      </div>

      <div className="about-box">
        <h3>HONESTLY PRICED</h3>
        <p>We constantly strive to offer the best products at the right prices.</p>
      </div>
    </div>

  </div>

  <button className="about-btn">KNOW MORE</button>

</section>
</section>
 
    </>
  );
}

export default Hero; 