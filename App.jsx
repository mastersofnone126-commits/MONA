import { Routes, Route } from 'react-router-dom';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Manifesto from './components/Manifesto';
import Trips from './components/Trips';
import Reviews from './components/Reviews';
import Process from './components/Process';
import Footer from './components/Footer';
import JournalPage from './pages/JournalPage';
import GalleryPage from './pages/GalleryPage';
import AboutPage from './pages/AboutPage';
import JournalsListPage from './pages/JournalsListPage';
import { BlogListPage, BlogPostPage } from './pages/BlogPage';
import './App.css';

function HomePage() {
  return (
    <>
      <Nav />
      <Hero />
      <Manifesto />
      <Trips />
      <Reviews />
      <Process />
      <Footer />
    </>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/journal/:id" element={<JournalPage />} />
      <Route path="/journals" element={<JournalsListPage />} />
      <Route path="/gallery" element={<GalleryPage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/blog" element={<BlogListPage />} />
      <Route path="/blog/:id" element={<BlogPostPage />} />
    </Routes>
  );
}

export default App;
