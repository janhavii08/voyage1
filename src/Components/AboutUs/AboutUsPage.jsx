import React from "react";
import './AboutUsPage.css'
import aboutUsExhibitonImg from "../../assets/aboutUsExhibitonImg.jpg";
import aboutUsMissionImg from "../../assets/aboutUsMissionImg.jpg";
import { FaLightbulb, FaUserAlt, FaChartLine } from "react-icons/fa";

const ExhibitionPage = () => {
  return (
    <>
    <section className="exhibition-section">
      <div className="exhibition-text">
        <h1>
          “We bring the stage. <br /> You steal the show.”
        </h1>
        <p>
          At Voyage, we transform your brand&apos;s vision into captivating
          exhibition stands and stalls, ensuring you make a lasting impression at
          every event. We&apos;ve been the trusted partner for businesses aiming
          to shine in the exhibition world.
        </p>
      </div>

      <div className="exhibition-image">
        <img src={aboutUsExhibitonImg} alt="Exhibition Stalls" />
      </div>
    </section>

    <VoyageDifferencePage/>
    <ExpertisePage/>
    <MissionPage/>
    </>
  );
};


const VoyageDifferencePage = () => {
  return (
    <section className="voyage-difference">
      <h1>The Voyage Difference: Excellence in Every Detail</h1>

      <div className="cards">
        <div className="card">
          <h3>Client-Centric Approach</h3>
          <p>
            As a growing company, we are committed to building long-term
            relationships by delivering high-quality, reliable solutions that
            exceed client expectations from day one.
          </p>
        </div>

        <div className="card">
          <h3>Tailored &amp; Sustainable</h3>
          <p>
            We offer customized solutions for unique brand identities, always
            prioritizing sustainable materials and eco-friendly practices.
          </p>
        </div>
      </div>
    </section>
  );
};

const expertiseList = [
  {
    number: "1",
    title: "Innovative Design",
    description:
      "Crafting visually stunning and functional exhibition stands that capture attention.",
  },
  {
    number: "2",
    title: "Robust Construction",
    description:
      "Building high-quality, durable structures that ensure safety and longevity for your display.",
  },
  {
    number: "3",
    title: "Seamless Logistics",
    description:
      "Managing efficient transportation, precise installation, and smooth dismantling.",
  },
  {
    number: "4",
    title: "Expert Project Management",
    description:
      "Ensuring every project is delivered on time and within budget, with meticulous attention to detail.",
  },
];

const ExpertisePage = () => {
  return (
    <section className="expertise-section">
      <h1>Our Comprehensive Expertise</h1>

      <div className="expertise-list">
        {expertiseList.map((item, index) => (
          <div key={index} className="expertise-item">
            <div className="number-shape">{item.number}</div>
            <div className="text">
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          </div>
        ))}
      </div>

    </section>
  );
};


const missionPoints = [
  {
    icon: <FaLightbulb />,
    title: "Innovative Solutions",
    description:
      "We deliver cutting-edge, high-quality exhibition solutions that captivate your audience.",
  },
  {
    icon: <FaUserAlt />,
    title: "Audience Connection",
    description:
      "Empowering clients to forge meaningful connections with their target audience.",
  },
  {
    icon: <FaChartLine />,
    title: "Maximized Impact",
    description:
      "Ensuring your brand achieves maximum visibility and impact at every event.",
  },
];

const MissionPage = () => {
  return (
    <div className="mission-container">
      <div className="mission-left">
        <h1>
          Our Mission: <br /> Elevating Your Brand
        </h1>

        <div className="mission-points">
          {missionPoints.map((point, index) => (
            <div key={index} className="mission-item">
              <div className="icon">{point.icon}</div>
              <div className="text">
                <h3>{point.title}</h3>
                <p>{point.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mission-right">
        <img src={aboutUsMissionImg} alt="Mission" />
      </div>
    </div>
  );
};


export default ExhibitionPage;
