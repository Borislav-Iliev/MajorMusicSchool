import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import AboutUs from './pages/AboutUs.jsx'
import Prices from './pages/Prices.jsx'
import ContactUs from './pages/ContactUs.jsx'
import Events from './pages/Events.jsx'
import Team from './pages/Team.jsx'
import ViolinCourse from './pages/ViolinCourse.jsx'
import SingingCourse from './pages/SingingCourse.jsx'
import GuitarCourse from './pages/GuitarCourse.jsx'
import PianoCourse from './pages/PianoCourse.jsx'
import SaxophoneCourse from './pages/SaxophoneCourse.jsx'
import FolkSingingCourse from './pages/FolkSingingCourse.jsx'
import HarpCourse from './pages/HarpCourse.jsx'
import TrumpetCourse from './pages/TrumpetCourse.jsx'
import ScrollToTop from './components/ScrollToTop.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/prices" element={<Prices />} />
        <Route path="/contacts" element={<ContactUs />} />
        <Route path="/events" element={<Events />} />
        <Route path="/team" element={<Team />} />
        <Route path="/courses/violin" element={<ViolinCourse />} />
        <Route path="/courses/singing" element={<SingingCourse />} />
        <Route path="/courses/guitar" element={<GuitarCourse />} />
        <Route path="/courses/piano" element={<PianoCourse />} />
        <Route path="/courses/saxophone" element={<SaxophoneCourse />} />
        <Route path="/courses/folklor-singing" element={<FolkSingingCourse />} />
        <Route path="/courses/harp" element={<HarpCourse />} />
        <Route path="/courses/trumpet" element={<TrumpetCourse />} />
        <Route path="/courses/violion" element={<Navigate to="/courses/violin" replace />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
