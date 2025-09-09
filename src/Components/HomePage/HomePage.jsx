import React from "react";
import "./HomePage.css";
import exhibitionImg from "../../assets/exhibitionImg.jpg";
import interactiveImg from "../../assets/interactiveImg.jpg";
import sustainableImg from "../../assets/sustainableImg.jpg"; 
import lightingImg from "../../assets/lightingImg.jpg";
import bg_home from "../../assets/bg_home.jpg";
import conatactBg from "../../assets/contactBg.jpg"
import { FaInstagram, FaFacebook, FaLinkedin, FaYoutube } from "react-icons/fa";
import { NavLink } from "react-router-dom";

// 1st screen
const HomePage = () => {
    return (
      <>
        <section className="home-section">
          <div className="content">
            <h1>
              Voyage : Elevate Your Brand <br />
              with Custom Exhibition Stands
            </h1>
            <p>
              Voyage specializes in crafting bespoke exhibition stalls and stands
              that capture attention and leave a lasting impression. From
              innovative design to flawless installation, we transform your trade
              show presence into an unforgettable brand experience.
            </p>
            <NavLink to="/aboutUs" className="know-more-btn">
              <button>Know More</button>
            </NavLink>

          </div>
  
          <div className="image">
            <img src={exhibitionImg} alt="Exhibition" />
          </div>
        </section>
  
        <DesignProcess/>
        <InnovativeDesign/>
        <SustainablePractices/>
        <ContactSection/>
        <FooterCTA/>

        
      </>
    );
  };

// 2nd screen

const steps = [
  {
    icon: "🤝",
    title: "Initial Consultation",
    description:
      "We begin by thoroughly understanding your objectives, budget, and brand guidelines to lay a strong foundation for your project.",
  },
  {
    icon: "📦",
    title: "Design",
    description:
      "Witness your vision with expert material selection to ensure every detail is perfect.",
  },
  {
    icon: "🔨",
    title: "Precision Manufacturing",
    description:
      "Our skilled craftsmen utilize advanced techniques for precision fabrication, undergoing rigorous quality checks at every stage to ensure perfection.",
  },
  {
    icon: "⚙️",
    title: "Installation & Support",
    description:
      "Our dedicated team handles on-site setup and provides comprehensive 24/7 technical support, ensuring a flawless and stress-free exhibition experience.",
  },
];

const DesignProcess = () => (
  <section className="design-process">
    <h2>The Voyage Design Process: From Concept to Reality</h2>
    <p>
      Our structured design process ensures every custom exhibition stand is
      meticulously planned and perfectly executed, turning your ideas into
      tangible success.
    </p>

    <div className="steps">
      {steps.map((step, index) => (
        <div key={index} className="step">
          <div className="icon">{step.icon}</div>
          <div className="text">
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </div>
        </div>
      ))}
    </div>
  </section>
);

// #3rd screen
const InnovativeDesign = () => (
  <section className="innovative-design">
    <h2>Innovative Design Elements</h2>
    <p>
      Discover the cutting-edge features and bespoke solutions that make Voyage
      exhibition stands stand out from the crowd, ensuring maximum engagement
      and impact.
    </p>

    <div className="design-cards">
      <div className="card">
        <h3>Interactive Displays</h3>
        <p>
          Engage your audience with touch screens, immersive VR experiences, and
          gamification to create memorable interactions and drive participation.
        </p>
        <img src={interactiveImg} alt="Interactive Displays" />
      </div>

      <div className="card">
        <h3>Sustainable Materials</h3>
        <p>
          Showcase your commitment to the environment with eco-friendly options,
          recycled content, and responsibly sourced materials, reducing your
          carbon footprint.
        </p>
        <img src={sustainableImg} alt="Sustainable Materials" />
      </div>

      <div className="card">
        <h3>Custom Lighting & AV</h3>
        <p>
          Create the perfect ambiance with custom lighting designs and
          integrated audio-visual solutions, including dynamic LED video walls
          and high-fidelity sound systems.
        </p>
        <img src={lightingImg} alt="Custom Lighting & AV" />
      </div>
    </div>
  </section>
);


// 4th Screen
const SustainablePractices = () => (
  <section className="sustainable-practices">
    <h2>Our Commitment to Sustainable Practices</h2>
    <p>
      At Voyage, sustainability is at the core of our operations. We are proud
      to be a carbon-neutral company, actively offsetting our emissions through
      certified programs. Our commitment extends to our material choices, with
      the use of recycled materials increasing sustainability year over year. We
      are diligently working towards achieving a zero-waste facility by 2030,
      striving for a greener future in the exhibition industry.
    </p>

    <div className="sustain-cards">
      <div className="s-card">
        <h3>Carbon Neutral Operations</h3>
        <p>Offsetting our carbon footprint to minimize environmental impact.</p>
      </div>

      <div className="s-card">
        <h3>Increased Recycled Materials</h3>
        <p>
          Prioritises eco-friendly practices by integrating recycled and
          reusable materials into our stall designs.
        </p>
      </div>

      <div className="s-card">
        <h3>Zero-Waste Goal</h3>
        <p>Targeting a zero-waste manufacturing facility by 2030.</p>
      </div>
    </div>
  </section>
);


const ContactSection = () => (
  <section
  className="contact-section">
    <h2>Contact Us: Let's Discuss Your Next Exhibition</h2>
    <p>
      Ready to create an unforgettable exhibition presence? Get in touch with Voyage today to discuss your project needs and receive a personalized consultation.
    </p>

    <div className="contact-methods">
      <div className="contact-box">
        <div className="contact-number">1</div>
        <h3>Call Us</h3>
        <p>
          Prefer to speak directly? Call us at{" "}
          <a href="tel:+917021226387">+91 7021226387</a>
        </p>
      </div>

      <div className="contact-box">
        <div className="contact-number">2</div>
        <h3>Email Us</h3>
        <p>
          Mail to Voyage:{" "}
          <a href="mailto:info@voyageworldwide.in">info@voyageworldwide.in</a>
        </p>
      </div>

      <div className="contact-box">
        <div className="contact-number">3</div>
        <h3>Visit Us</h3>
        <p>
          Visit our manufacturing facility and office at: <strong>Office No.109 Shreeji Vihar Society, Tata Road No.2, Opera House, Mumbai - 400006</strong>
        </p>
      </div>
    </div>
  </section>
);

// New Footer Section
const FooterCTA = () => (
  <footer className="footer-cta">
    <h2>Ready to Elevate Your Brand?</h2>
    <p>
      Don't just exhibit; dominate your next trade show with a custom stand designed and built by Voyage. 
      Transform your presence and achieve unparalleled success.
    </p>
    
    <p>Connect with us on social media:</p>
    <div className="social-icons">
      <a href="https://instagram.com" target="_blank" rel="noreferrer"><FaInstagram /> Instagram</a>
      <a href="https://facebook.com" target="_blank" rel="noreferrer"><FaFacebook /> Facebook</a>
      <a href="https://linkedin.com" target="_blank" rel="noreferrer"><FaLinkedin /> LinkedIn</a>
      <a href="https://youtube.com" target="_blank" rel="noreferrer"><FaYoutube /> YouTube</a>
    </div>
  </footer>
);

export default HomePage;
