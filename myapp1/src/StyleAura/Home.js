import React from "react";
import banner1 from "./assests/banner1.png";
import banner2 from "./assests/banner2.png";
import banner3 from "./assests/banner3.png";
import Category from "./Category";


const Home = () => {
  return (
    <div>

      <div id="styleCarousel" className="carousel slide">

        {/* Indicators */}
        <div className="carousel-indicators">
          <button
            type="button"
            data-bs-target="#styleCarousel"
            data-bs-slide-to="0"
            className="active"
          ></button>

          <button
            type="button"
            data-bs-target="#styleCarousel"
            data-bs-slide-to="1"
          ></button>

          <button
            type="button"
            data-bs-target="#styleCarousel"
            data-bs-slide-to="2"
          ></button>
        </div>


        <div className="carousel-inner">


          {/* Women's Slide */}
          <div className="carousel-item active women-slider">

            <div className="container">
              <div className="row align-items-center">

                <div className="col-lg-6 col-md-6">
                  <h5>NEW ARRIVALS</h5>

                  <h1>
                    Discover Your Perfect Style
                  </h1>

                  <p>
                    Explore elegant dresses, trendy outfits,
                    and timeless fashion pieces crafted to
                    make every moment special.
                  </p>

                  <button className="shop-btn">
                    Shop Women's Collection
                  </button>
                </div>


                <div className="col-lg-6 col-md-6 text-center">
                  <img
                    src={banner1}
                    className="banner-img"
                    alt="women fashion"
                  />
                </div>

              </div>
            </div>

          </div>



          {/* Men's Slide */}
          <div className="carousel-item men-slider">

            <div className="container">
              <div className="row align-items-center">

                <div className="col-lg-6 col-md-6">

                  <h5>MODERN COLLECTION</h5>

                  <h1>
                    Style That Defines You
                  </h1>

                  <p>
                    Upgrade your wardrobe with premium
                    men's fashion designed for confidence.
                  </p>

                  <button className="shop-btn">
                    Shop Men's Collection
                  </button>

                </div>


                <div className="col-lg-6 col-md-6 text-center">

                  <img
                    src={banner2}
                    className="banner-img"
                    alt="men fashion"
                  />

                </div>

              </div>
            </div>

          </div>



          {/* Jewelry Slide */}
          <div className="carousel-item jewelry-slider">

            <div className="container">
              <div className="row align-items-center">

                <div className="col-lg-6 col-md-6">

                  <h5>LUXURY COLLECTION</h5>

                  <h1>
                    Add Elegance To Every Look
                  </h1>

                  <p>
                    Discover beautiful jewelry and accessories
                    that complete your style.
                  </p>

                  <button className="shop-btn">
                    Explore Jewelry
                  </button>

                </div>


                <div className="col-lg-6 col-md-6 text-center">

                  <img
                    src={banner3}
                    className="banner-img"
                    alt="jewelry"
                  />

                </div>

              </div>
            </div>

          </div>


        </div>


        {/* Controls */}

        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#styleCarousel"
          data-bs-slide="prev"
        >
          <span className="carousel-control-prev-icon"></span>
        </button>


        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#styleCarousel"
          data-bs-slide="next"
        >
          <span className="carousel-control-next-icon"></span>
        </button>


      </div>
      <section className="conatiner p-5">
        <div className="row">
          <div className="col-md-12">
            <Category />
          </div>
        </div>

      </section>

    </div>



  );
};



export default Home;