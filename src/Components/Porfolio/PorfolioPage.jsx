import React from "react";
import "./PortfolioPage.css";
import portfolioStandsImg from "../../assets/portfolioStandsImg.jpg"; 
import StandsGrid from "../../assets/standsGrid.jpg"

import { FaLightbulb, FaMobileAlt, FaPalette } from "react-icons/fa";

const highlights = [
  {
    icon: <FaLightbulb size={32} />,
    title: "Integrated LED Lighting",
    description:
      "Strategic lighting solutions can increase booth traffic by up to 30%, drawing attention to key product displays.",
  },
  {
    icon: <FaMobileAlt size={32} />,
    title: "Interactive Displays",
    description:
      "Touchscreens and digital interfaces can boost product demos and engagement by as much as 45%, offering immersive experiences.",
  },
  {
    icon: <FaPalette size={32} />,
    title: "Immersive Branding",
    description:
      "Seamless brand integration through custom graphics and materials creates a cohesive and memorable environment for visitors.",
  },
];

// Design Highlights Component
const DesignHighlights = () => (
  <section className="design-highlights">
    <h2>Design Highlights</h2>
    <p>
      At Voyage, we integrate cutting-edge elements to ensure your stand not
      only looks great but also performs effectively. Our focus on detail and
      innovation drives results.
    </p>

    <div className="highlight-list">
      {highlights.map((item, index) => (
        <div key={index} className="highlight-item">
          <div className="icon">{item.icon}</div>
          <div className="text">
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </div>
        </div>
      ))}
    </div>
  </section>
);

const StandsAndStalls = () => (
  <section className="stands-stalls">
    <div className="content-wrapper">
      {/* Left Side Image */}
      <div className="image-container">
        <img src={StandsGrid} alt="Types of Stands and Stalls" />
      </div>

      {/* Right Side Text */}
      <div className="text-container">
        <h2>Types of Stands & Stalls</h2>

        <div className="stand-type">
          <div className="icon">📦</div>
          <div>
            <h3>Modular Stands</h3>
            <p>
              Lightweight, reusable, and cost-effective, our modular stands
              offer flexibility and quick assembly for various event sizes. Ideal
              for businesses seeking efficiency.
            </p>
          </div>
        </div>

        <div className="stand-type">
          <div className="icon">🔨</div>
          <div>
            <h3>Custom Builds</h3>
            <p>
              Unique designs tailored precisely to your brand's vision and
              specific needs. We create bespoke structures that make a lasting
              impression.
            </p>
          </div>
        </div>

        <div className="stand-type">
          <div className="icon">🏬</div>
          <div>
            <h3>Retail Kiosks</h3>
            <p>
              Compact, eye-catching, and optimized for product display, our
              retail kiosks are perfect for engaging customers in high-traffic
              areas.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
);


const ContactPage = () => (
  <section className="contact-page">
    <h2>Contact Us for a Custom Design</h2>
    <p>
      Ready to create an unforgettable presence at your next exhibition? Our team
      at Voyage is eager to design a stand or stall that perfectly captures your
      brand&apos;s essence and objectives. Fill out our contact form or visit our
      contact page for enquiry.
    </p>

    <div className="accordion">
      <div className="accordion-item">
        <h3>Connect with Voyage</h3>
        <p>
          Request a complimentary consultation and quote for your bespoke exhibition
          stand design. Our experts will assess your needs and provide a tailored
          solution.
        </p>
      </div>

      <div className="accordion-item">
        <h3>Why Choose Voyage?</h3>
        <p className="lastText">
          We combine innovative design, premium materials, and unparalleled customer
          service to deliver stands that exceed expectations and drive results. We
          handle everything from concept to installation.
        </p>
      </div>
    </div>
  </section>
);




// Portfolio Page Component
const PortfolioPage = () => {
  return (
    <>
      <section className="portfolio-section">
        <div className="portfolio-content">
          <h1>
            Portfolio: Exhibition Stands <br /> & Stalls by Voyage
          </h1>
          <p>
            Voyage specializes in creating exceptional exhibition stands and
            stalls that capture attention and elevate brands. Explore our
            portfolio to see how we bring visions to life with innovative design
            and expert craftsmanship, ensuring your presence stands out at any
            event.
          </p>
        </div>
        <div className="portfolio-image">
          <img src={portfolioStandsImg} alt="Exhibition Stands by Voyage" />
        </div>
      </section>

      <DesignHighlights />
      <StandsAndStalls/>
      <ContactPage/>

    </>
  );
};



export default PortfolioPage;
