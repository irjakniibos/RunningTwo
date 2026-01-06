import React, { useState } from 'react';
import './Gallery.css';

const Gallery = ({ gallery }) => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [loadedImages, setLoadedImages] = useState({});

  const handleImageLoad = (index) => {
    setLoadedImages(prev => ({ ...prev, [index]: true }));
  };

  const openModal = (image) => {
    setSelectedImage(image);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  return (
    <section className="section gallery-section">
      <div className="container">
        <h2 className="section-title">Gallery</h2>
        <p className="gallery-subtitle">Momen-momen perjalanan lari</p>
        
        <div className="gallery-grid">
          {gallery.images.map((image, index) => (
            <div 
              key={index} 
              className="gallery-item fade-in-up"
              style={{animationDelay: `${index * 0.1}s`}}
              onClick={() => openModal(image)}
            >
              {!loadedImages[index] && <div className="gallery-placeholder"></div>}
              <img 
                src={image.url} 
                alt={image.caption}
                loading="lazy"
                decoding="async"
                onLoad={() => handleImageLoad(index)}
                className={loadedImages[index] ? 'loaded' : 'loading'}
              />
              <div className="gallery-overlay">
                <span className="gallery-icon">🔍</span>
                <p className="gallery-caption">{image.caption}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal untuk melihat foto full */}
      {selectedImage && (
        <div className="gallery-modal" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>×</button>
            <img 
              src={selectedImage.url} 
              alt={selectedImage.caption}
              loading="eager"
              decoding="async"
            />
            <p className="modal-caption">{selectedImage.caption}</p>
          </div>
        </div>
      )}
    </section>
  );
};

export default Gallery;
