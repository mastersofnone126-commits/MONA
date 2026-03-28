import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { galleryImages } from '../data/gallery';
import Nav from '../components/Nav';
import Footer from '../components/Footer';
import './GalleryPage.css';

export default function GalleryPage() {
  const [selectedImg, setSelectedImg] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') setSelectedImg(null);
      if (selectedImg !== null) {
        if (e.key === 'ArrowRight') setSelectedImg((selectedImg + 1) % galleryImages.length);
        if (e.key === 'ArrowLeft') setSelectedImg((selectedImg - 1 + galleryImages.length) % galleryImages.length);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedImg]);

  return (
    <div className="gallery-page">
      <Nav />

      <div className="gallery-header">
        <div className="container">
          <Link to="/" className="gallery-back t-mono">&larr; Home</Link>
          <h1 className="gallery-title t-display">Gallery</h1>
          <p className="gallery-subtitle t-body">Moments from the field. Every image from our own trips.</p>
        </div>
      </div>

      <div className="gallery-grid container">
        {galleryImages.map((img, i) => (
          <div
            className="gallery-item"
            key={i}
            onClick={() => setSelectedImg(i)}
          >
            <img src={img.src} alt={img.alt} loading="lazy" />
            <div className="gallery-item-overlay">
              <span className="t-micro">{img.location}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox */}
      {selectedImg !== null && (
        <div className="lightbox" onClick={() => setSelectedImg(null)}>
          <button className="lightbox-close t-mono" onClick={() => setSelectedImg(null)}>&times;</button>
          <button
            className="lightbox-prev"
            onClick={(e) => { e.stopPropagation(); setSelectedImg((selectedImg - 1 + galleryImages.length) % galleryImages.length); }}
          >&larr;</button>
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <img src={galleryImages[selectedImg].src} alt={galleryImages[selectedImg].alt} />
            <div className="lightbox-caption">
              <span className="t-micro">{galleryImages[selectedImg].location}</span>
              {galleryImages[selectedImg].trip && (
                <Link to={`/journal/${galleryImages[selectedImg].trip}`} className="lightbox-link t-mono">
                  Read Journal &rarr;
                </Link>
              )}
            </div>
          </div>
          <button
            className="lightbox-next"
            onClick={(e) => { e.stopPropagation(); setSelectedImg((selectedImg + 1) % galleryImages.length); }}
          >&rarr;</button>
        </div>
      )}

      <Footer />
    </div>
  );
}
