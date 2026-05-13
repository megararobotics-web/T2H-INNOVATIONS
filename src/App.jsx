import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home.jsx';
import AboutUs from './pages/AboutUs.jsx';
import Nethravaad from './pages/Nethravaad.jsx'
import Brochure from './pages/Brochure.jsx';
import Certification from './pages/Certification.jsx';
import Product from './components/Product.jsx';
import Teams from './pages/Teams.jsx';
import ContactUs from './pages/ContactUs.jsx';
import CustomerSupport from './pages/CustomerSupport.jsx';

const App = () => (
  <>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/aboutus" element={<AboutUs/>} />
      <Route path="/nethravaad" element={<Nethravaad/>} />
      <Route path="/brochure" element={<Brochure/>} />
      <Route path="/certification" element={<Certification/>}/>
      <Route path="/products" element={<Product/>} />
      <Route path="/teams" element={<Teams/>} />
      <Route path="/contactus" element={<ContactUs/>} />
      <Route path="/customersupport" element={<CustomerSupport/>} />
      <Route path="*" element={<h2>404: Not Found</h2>} />
    </Routes>
  </>
);

export default App;
