import React from 'react'
import Navbar from './Components/Navbar/Navbar'
import HomePage from './Components/HomePage/HomePage'
import PortfolioPage from './Components/Porfolio/PorfolioPage'
import AboutUsPage from './Components/AboutUs/AboutUsPage'
import OurServicesPage from './Components/OurServices/OurServicesPage'
import ContactUsPage from './Components/ContactUs/ContactUsPage'


import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

const App = () => {
  return (
    <div className='container'>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/portfolio" element={<PortfolioPage />} />
          <Route path="/aboutUs" element={<AboutUsPage />} />
          <Route path="/ourservices" element={<OurServicesPage />} />
          <Route path="/contactUs" element={<ContactUsPage />} />


        </Routes>
      </Router>
    </div>
  )
}

export default App
