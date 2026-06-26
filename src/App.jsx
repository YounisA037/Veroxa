import { Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar.jsx";
import Hero from "./Components/Hero.jsx";
import Techstack from "./Components/Techstack.jsx";
import About from "./Components/About.jsx";
import Services from "./Components/Services.jsx";
import WhyChoose from "./Components/WhyChoose.jsx";
import Consultation from "./Components/Consultation.jsx";
import CaseStudy from "./Components/CaseStudy.jsx";
import Blog from "./Components/Blog.jsx";
import Contact from "./Components/Contact.jsx";
import Footer from "./Components/Footer.jsx";
import AuthPage from "./Components/AuthPage.jsx";
import MainLayout from "./Layout/MainLayout.jsx";

function Home() {
  return (
    <>
     
      <Hero />
      <Techstack />
      <About />
      <Services />
      <WhyChoose />
      <Footer/>
    </>
  );
}

function App() {
  return (
    <Routes>
   
      <Route path="/" element={<AuthPage/>}></Route>
         <Route element={<MainLayout />}>
      <Route path="/home" element={<Home />} />
      <Route path="/hero" element={<Hero/>}></Route>
      <Route path="/About" element={<About/>}></Route>
      <Route path="/Services" element={<Services/>}></Route>
      <Route path="/consultation" element={<Consultation />} />
      <Route/>
      <Route path="/CaseStudy" element={<CaseStudy/>}></Route>
      <Route path="/Blog" element={<Blog/>}></Route>
      <Route path="/Contact" element={<Contact/>}></Route>
    </Route>
    </Routes>
  );
}

export default App;