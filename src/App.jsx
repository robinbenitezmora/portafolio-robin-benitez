import React from 'react';
import Header from './components/header/Header';
import Footer from './components/footer/Footer';
import Nav from './components/nav/Nav';
import About from './components/about/About';
import Contact from './components/contact/Contact';
import Experience from './components/experience/Experience';
import Service from './components/service/Service';
import Trayectoria from './components/trayectoria/Trayectoria';

const App = () => {
  return (
    <div>
      <Header />
      <Nav />
      <About />
      <Experience />
      <Service />
      <Trayectoria />
      <Contact />
      <Footer />
    </div>
  );
};

export default App;