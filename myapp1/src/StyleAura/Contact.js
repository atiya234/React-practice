import React from "react";
import SendEnquiry from "./SendEnquiry";
const Contact = () => {
  return (
    <div className="container my-5">

      {/* Heading */}
      <div className="text-center mb-5">
        <h1 className="contact-heading">Contact Us</h1>
        <p className="contact-subheading">
          We'd love to hear from you! Whether you have a question about our
          products, orders, or simply want to say hello, feel free to get in touch.
        </p>
      </div>

      <div className="row g-4">

        {/* Contact Information */}
        <div className="col-lg-5">
          <div className="card border-0 shadow-sm p-4 h-100">

            <h3 className="mb-4">Get In Touch</h3>

            <p>
              <strong>📍 Address</strong><br />
              StyleAura Fashion Store<br />
              Banjara Hills, Hyderabad, Telangana 500034
            </p>

            <p>
              <strong>📞 Phone</strong><br />
              +91 98765 43210
            </p>

            <p>
              <strong>✉️ Email</strong><br />
              support@styleaura.com
            </p>

            <p>
              <strong>🕒 Business Hours</strong><br />
              Monday – Saturday<br />
              10:00 AM – 8:00 PM
            </p>

            <p>
              <strong>🌐 Follow Us</strong><br />
              Facebook | Instagram | X | Pinterest
            </p>

          </div>
        </div>

        {/* Contact Form */}
        <div className="col-lg-7">
          <div className="card border-0 shadow-sm p-4">

            <h3 className="mb-4">Send Us a Message</h3>

           <SendEnquiry />

          </div>
        </div>

      </div>

    </div>
  );
};

export default Contact;