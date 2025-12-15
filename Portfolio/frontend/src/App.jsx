import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Header from './components/Header';
import Home from './Components/Home';
import About from './components/About';
import Projects from './Components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/api/projects')
      .then(res => setProjects(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div className="min-h-screen bg-gray-100">
      <Header />
      <Home />
      <About />
      <Projects projects={projects} />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;