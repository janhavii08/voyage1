import React from "react";
import "./ContactUsPage.css";
import contactBg from "../../assets/contactBg.jpg"; 
import contactPic1 from "../../assets/contactPic1.jpg";
import { FaEnvelope, FaPhoneAlt, FaHourglassHalf } from "react-icons/fa";
import { FaInstagram, FaLinkedin, FaFacebook, FaYoutube } from "react-icons/fa";
import contactPic2 from "../../assets/contactPic2.jpg";
import bg_contact from "../../assets/bg_contact.jpg";

const ContactPage = () => {
  return (
    <>
    <section 
      className="contact-hero"
      style={{ backgroundImage: `url(${bg_contact})` }}
    >
      <div className="overlay">
        <div className="contact-content">
          <h1>Contact Voyage: Your Premier Exhibition Partner</h1>
          <p>
            Voyage is your trusted partner for crafting exceptional exhibition 
            experiences. Our expert team provides prompt assistance, ensuring 
            your stands and stalls contribute to a truly successful and impactful 
            exhibition.
          </p>
        </div>
      </div>
    </section>

    <TouchPage/>
    <GeneralInquiries/>
    <SalesBooking/>
    <CustomDesignRequests/>
    <VisitShowroom/>
    <ContactFormInfo/>
    <ConnectPage/>
    </>
  );
};


const TouchPage = () => {
  return (
    <section className="touch-section">
      <div className="touch-text">
        <h2>Get in Touch with Voyage</h2>

        <div className="touch-card">
          <h3>Seamless Communication</h3>
          <p>
            We offer multiple convenient methods for you to connect with us,
            ensuring you can reach our team whenever you need support.
          </p>
        </div>

        <div className="touch-card">
          <h3>Dedicated Support</h3>
          <p>
            Our committed team is ready to provide personalized assistance for
            all your inquiries, from initial questions to detailed project
            discussions.
          </p>
        </div>
      </div>

      <div className="touch-image">
        <img src={contactPic1} alt="Contact illustration" />
      </div>
    </section>
  );
};

const GeneralInquiries = () => {
  return (
    <section className="general-inquiries">
      <h2>General Inquiries</h2>

      <div className="inquiries-grid">
        {/* Email */}
        <div className="inquiry-card">
          <div className="icon-box">
            <FaEnvelope className="icon" />
          </div>
          <div className="content">
            <h3>
              Email:{" "}
              <a href="mailto:info@voyageworldwide.in">
                info@voyageworldwide.in
              </a>
            </h3>
            <p>
              For all general questions and non-urgent messages, our email
              support team is ready to assist you promptly.
            </p>
          </div>
        </div>

        {/* Phone */}
        <div className="inquiry-card">
          <div className="icon-box">
            <FaPhoneAlt className="icon" />
          </div>
          <div className="content">
            <h3>
              Phone:{" "}
              <a href="tel:+917021226387">
                +91 7021226387
              </a>
            </h3>
            <p>
              Reach us directly by phone Monday to Friday, from 10 AM to 6 PM
              IST, for immediate assistance.
            </p>
          </div>
        </div>

        {/* Response Time */}
        <div className="inquiry-card">
          <div className="icon-box">
            <FaHourglassHalf className="icon" />
          </div>
          <div className="content">
            <h3>Response Time</h3>
            <p>
              We aim to respond to all general inquiries within 1-2 business
              days, ensuring timely communication.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

const SalesBooking = () => {
  return (
    <section className="sales-booking">
      <h2>Sales & Booking</h2>

      <div className="sales-grid">
        {/* Left Column */}
        <div className="sales-item">
          <h3>Email for Sales</h3>
          <p>
            Connect with our sales team for quotes and for bookings:{" "}
            <a href="mailto:info@voyageworldwide.in">
              info@voyageworldwide.in
            </a>
            . Provide event specifics for a faster, more accurate estimate.
          </p>
        </div>

        {/* Right Column */}
        <div className="sales-item">
          <h3>Direct Line</h3>
          <p>
            Call our dedicated sales line at{" "}
            <a href="tel:+917021226387">+91 7021226387</a> for immediate
            assistance with booking and detailed project discussions.
          </p>
        </div>
      </div>
    </section>
  );
};

const CustomDesignRequests = () => (
  <section className="custom-design">
    <h2>Custom Design Requests</h2>

    <div className="request-item">
      <h3>▼ Email: <a href="mailto:info@voyageworldwide.in">info@voyageworldwide.in</a></h3>
      <p>
        Send us your unique vision and requirements for custom exhibition stands.
        Attaching drawings or example images (max 10MB) can help us understand
        your needs better.
      </p>
    </div>

    <div className="request-item">
      <h3>▼ Call: <a href="tel:+917021226387">+91 7021226387</a></h3>
      <p>
        Speak directly with our design specialists to discuss your custom
        project in detail. We'll guide you through the process of bringing
        your vision to life.
      </p>
    </div>
  </section>
);


const VisitShowroom = () => {
  return (
    <section className="visit-showroom">
      {/* Left Side Image */}
      <div className="visit-left">
        <img src={contactPic2} alt="Showroom" />
      </div>

      {/* Right Side Content */}
      <div className="visit-right">
        <h2>Visit Our Showroom</h2>

        <div className="visit-step">
          <span className="step-number">1</span>
          <div className="step-content">
            <h3>Location</h3>
            <p>
              Office No.109 Shreeji Vihar Society Tata Road No.2 Opera House
              <br />
              Mumbai - 400006
            </p>
          </div>
        </div>

        <div className="visit-step">
          <span className="step-number">2</span>
          <div className="step-content">
            <h3>Schedule</h3>
            <p>Visits are by appointment only from 10 AM to 6 PM.</p>
          </div>
        </div>

        <div className="visit-step">
          <span className="step-number">3</span>
          <div className="step-content">
            <h3>Book Your Visit</h3>
            <p>
              To schedule your personalized tour, please call us at{" "}
              <a href="tel:+917021226387">+91 7021226387</a> or send an email to
              book your preferred time.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};


const steps = [
  {
    number: "1",
    title: "Fill in Details",
    description:
      "Provide your name, email, phone number, and a detailed message in the respective fields.",
  },
  {
    number: "2",
    title: "Secure Submission",
    description:
      "Our form utilizes data encryption and adheres to GDPR compliance, ensuring your information is protected.",
  },
  {
    number: "3",
    title: "Confirmation",
    description:
      `Upon successful submission, you will receive a confirmation message: "Thank you! We'll be in touch shortly."`,
  },
];

const ContactFormInfo = () => {
  return (
    <section className="contact-form-info">
      <h2 className="heading">Online Contact Form</h2>

      <div className="steps-container">
        {steps.map((step, index) => (
          <div key={index} className="step">
            <div className="step-number">{step.number}</div>
            <div className="step-content">
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};


const ConnectPage = () => {
  const socials = [
    {
      icon: <FaInstagram size={40} />,
      title: "Instagram",
      text: "Follow us on Instagram to see our latest exhibition designs and behind-the-scenes content.",
    },
    {
      icon: <FaLinkedin size={40} />,
      title: "LinkedIn",
      text: "Connect with us on LinkedIn for industry insights, career opportunities, and professional updates.",
    },
    {
      icon: <FaFacebook size={40} />,
      title: "Facebook",
      text: "Like our Facebook page for company news, event updates, and client testimonials.",
    },
    {
      icon: <FaYoutube size={40} />,
      title: "Youtube",
      text: "Subscribe to our channel for exclusive content of new projects.",
    },
  ];

  return (
    <section className="connect-page">
      <h2>Connect with Voyage</h2>
      <div className="connect-grid">
        {socials.map((item, index) => (
          <div className="connect-item" key={index}>
            <div className="icon">{item.icon}</div>
            <div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};


export default ContactPage;
