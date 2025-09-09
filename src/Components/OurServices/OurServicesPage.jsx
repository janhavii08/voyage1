import React from "react";
import "./OurServicesPage.css";
import { FaSyncAlt, FaExpand, FaClock } from "react-icons/fa";
import servicesPic1 from "../../assets/servicesPic1.jpg";
import servicesPic2 from "../../assets/servicesPic2.jpg"; 
import { FaExpandArrowsAlt, FaClipboardCheck, FaSuitcase } from "react-icons/fa";
import bgServices from "../../assets/bg_services.jpg"; 

const ServicesPage = () => {
  return (
    <>
    <section 
      className="services-section"
      style={{ backgroundImage: `url(${bgServices})` }}
    >
      <div className="overlay">
        <h1>Our Services: Exhibition Stalls & Stands</h1>
        <p>
          Voyage is your dedicated partner for creating impactful and unforgettable
          exhibition experiences. We specialize in crafting custom and modular
          stands tailored precisely to your brand and strategic goals, offering
          comprehensive, end-to-end solutions from initial concept to seamless
          installation and dismantle.
        </p>
      </div>
    </section>

    <CustomPage/>
    <ModularStands/>
    <Fabrication/>
    <InstallationPage/>
    <QuoteSection/>
    </>
  );
};


const CustomPage = () => {
  return (
    <section className="services-detail">
      <h1>Custom Exhibition Stand Design</h1>

      <div className="services-grid">
        <div className="service-card">
          <h2>Voyage Creations</h2>
          <p>
            Collaborate directly with our expert designers to bring your vision
            to life. We specialize in creating exhibition stands that perfectly
            reflect your brand identity and objectives.
          </p>
        </div>

        <div className="service-card">
          <h2>Refine to Perfection</h2>
          <p>
            Our iterative design process typically includes an average of three
            design revisions, ensuring every detail is refined to your
            satisfaction. Design fees are determined by the project's complexity.
          </p>
        </div>
      </div>
    </section>
  );
};


const ModularStands = () => {
  return (
    <section className="modular-section">
      <h1>Modular Exhibition Stands</h1>

      <div className="modular-grid">
        <div className="modular-card">
          <FaSyncAlt className="icon" />
          <h2>Flexible & Reusable</h2>
          <p>
            Discover the cost-effectiveness of our modular exhibition solutions.
            Designed for flexibility, these stands can be easily reconfigured
            and reused across multiple events, maximizing your investment.
          </p>
        </div>

        <div className="modular-card">
          <FaExpand className="icon" />
          <h2>Adaptable Configurations</h2>
          <p>
            Our modular systems come in a wide range of sizes and configurations,
            allowing them to effortlessly adapt to various booth spaces and
            exhibition layouts.
          </p>
        </div>

        <div className="modular-card">
          <FaClock className="icon" />
          <h2>Quick Setup</h2>
          <p>
            Benefit from rapid assembly and dismantling times with our modular
            stands, significantly reducing labor costs and streamlining your
            event logistics.
          </p>
        </div>
      </div>
    </section>
  );
};


const Fabrication = () => {
  return (
    <section className="fabrication-section">
      {/* Left Image */}
      <div className="fabrication-image">
        <img src={servicesPic1} alt="Exhibition Stand Fabrication" />
      </div>

      {/* Right Content */}
      <div className="fabrication-content">
        <h2>Exhibition Stand Fabrication</h2>

        <div className="fabrication-box">
          <h3>In-House Manufacturing</h3>
          <p>
            Our in-house manufacturing capabilities ensure stringent quality
            control and timely delivery for every project. We maintain full
            oversight from start to finish.
          </p>
        </div>

        <div className="fabrication-box">
          <h3>Premium Materials</h3>
          <p>
            We utilize a diverse range of high-quality materials including
            aluminum, wood, acrylic, and a growing selection of sustainable
            options to meet your specific needs.
          </p>
        </div>

        <div className="fabrication-box">
          <h3>Vibrant Graphics</h3>
          <p>
            Experience stunning visual impact with our high-resolution printing
            and graphics services, ensuring your brand message is displayed with
            exceptional clarity and vibrancy.
          </p>
        </div>
      </div>
    </section>
  );
};



const InstallationPage = () => {
  return (
    <section className="installation-section">
      {/* Left Side Image */}
      <div className="installation-image">
        <img src={servicesPic2} alt="Installation and Dismantling" />
      </div>

      {/* Right Side Content */}
      <div className="installation-content">
        <h2>Installation and Dismantling</h2>

        {/* Professional Setup */}
        <div className="installation-item">
          <FaExpandArrowsAlt className="installation-icon" />
          <div>
            <h3>Professional Setup</h3>
            <p>
              Our highly skilled installation team ensures a seamless and
              efficient setup of your exhibition stand, handling all technical
              aspects with precision and care.
            </p>
          </div>
        </div>

        {/* On-Site Management */}
        <div className="installation-item">
          <FaClipboardCheck className="installation-icon" />
          <div>
            <h3>On-Site Management</h3>
            <p>
              Enjoy peace of mind with our dedicated on-site project management,
              coordinating all logistics to guarantee a smooth and hassle-free
              exhibition experience.
            </p>
          </div>
        </div>

        {/* Post-Event Service */}
        <div className="installation-item">
          <FaSuitcase className="installation-icon" />
          <div>
            <h3>Post-Event Service</h3>
            <p>
              After your event concludes, our team handles the complete
              dismantling and can arrange for storage of your stand, providing a
              truly comprehensive and hassle-free service. Installation costs
              average 15% of the total stand cost.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

const QuoteSection = () => {
  return (
    <section className="quote-section">
      <h2 className="quote-title">Get a Custom Quote</h2>
      
      <div className="quote-cards">
        <div className="quote-card">
          <h3 className="quote-number">24/7</h3>
          <h4 className="quote-heading">Contact Us</h4>
          <p className="quote-text">
            Reach out to us today to discuss your unique exhibition goals and specific requirements. 
            Our team is ready to assist you.
          </p>
        </div>

        <div className="quote-card">
          <h3 className="quote-number">Free</h3>
          <h4 className="quote-heading">Consultation</h4>
          <p className="quote-text">
            Take advantage of a complimentary consultation to receive expert advice 
            on the best stand solutions tailored to your needs.
          </p>
        </div>

        <div className="quote-card">
          <h3 className="quote-number">48</h3>
          <h4 className="quote-heading">Hours</h4>
          <p className="quote-text">
            Receive a detailed, personalized quote within just 48 hours, 
            allowing you to quickly plan your next successful exhibition with Voyage.
          </p>
        </div>
      </div>
    </section>
  );
};


export default ServicesPage;
