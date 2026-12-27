import React from "react";
import store from "./assests/store.jpg";


const About = () => {
  return (
    <div className="about-page">

      {/* Hero Section */}
      <section className="about-hero">
        <div className="container">
          <h1>About StyleAura</h1>
          <p>
            Where fashion meets elegance and every style tells a story.
          </p>
        </div>
      </section>


      {/* About Content */}
      <section className="about-content">
        <div className="container">
          <div className="row align-items-center">

            <div className="col-lg-6">
              <h2>Our Story</h2>

              <p>
                StyleAura was created with a vision to bring modern fashion
                closer to everyone. We believe that style is not just about
                clothing, but about confidence, personality, and self-expression.
              </p>

              <p>
                From elegant outfits to beautiful accessories, we carefully
                select collections that help you create a look that feels
                uniquely yours.
              </p>

            </div>


            <div className="col-lg-6">
              <img
                src={store}
                className="img-fluid about-img"
                alt="StyleAura fashion"
              />
            </div>

          </div>
        </div>
      </section>


      {/* Mission Section */}
      <section className="mission-section">
        <div className="container text-center">

          <h2>Our Mission</h2>

          <p>
            Our mission is to provide stylish, high-quality fashion pieces
            that inspire confidence and celebrate individuality.
          </p>

        </div>
      </section>


      {/* Why Choose Us */}
      <section className="why-section">

        <div className="container">

          <h2 className="text-center mb-5">
            Why Choose StyleAura?
          </h2>

          <div className="row">

            <div className="col-md-4">
              <div className="about-card">
                <h4>✨ Premium Quality</h4>
                <p>
                  Carefully selected products with excellent quality and style.
                </p>
              </div>
            </div>


            <div className="col-md-4">
              <div className="about-card">
                <h4>🌸 Latest Trends</h4>
                <p>
                  Stay updated with modern fashion collections and designs.
                </p>
              </div>
            </div>


            <div className="col-md-4">
              <div className="about-card">
                <h4>💖 Customer First</h4>
                <p>
                  We focus on creating a smooth and enjoyable shopping journey.
                </p>
              </div>
            </div>

          </div>

        </div>

      </section>

    </div>
  );
};

export default About;