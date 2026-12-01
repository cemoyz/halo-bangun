'use client';

import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import Lightbox from 'react-image-lightbox';
import 'react-image-lightbox/style.css';
import { formatSafeImageUrl } from '@/lib/imgbb';
import { PORTFOLIO_CATEGORY_OPTIONS, getPortfolioCategoryLabel } from '@/lib/contentLabels';

const categories = [
  { key: 'ALL', label: 'Semua Kategori' },
  ...PORTFOLIO_CATEGORY_OPTIONS.map((opt) => ({ key: opt.value, label: opt.label })),
];

const Project = ({ items = [], whatsappNumber }) => {
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [lightboxImages, setLightboxImages] = useState([]);
  const [photoIndex, setPhotoIndex] = useState(-1);

  const normalizedPhone = String(whatsappNumber || '6282135450404').replace(/[^0-9]/g, '');
  const waHref = `https://wa.me/${normalizedPhone.startsWith('0') ? `62${normalizedPhone.slice(1)}` : normalizedPhone}`;

  const projectsList = Array.isArray(items) ? items : [];

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'ALL') return projectsList;
    return projectsList.filter((p) => p.category === selectedCategory);
  }, [projectsList, selectedCategory]);

  const handleOpen = (item, fallbackIndex) => {
    const gallery = Array.isArray(item.gallery_urls)
      ? item.gallery_urls.map((u) => formatSafeImageUrl(u)).filter(Boolean)
      : [];
    const mainImg = formatSafeImageUrl(item.image_url);
    if (gallery.length > 0 && mainImg) {
      setLightboxImages([mainImg, ...gallery]);
      setPhotoIndex(0);
    } else {
      setLightboxImages(filteredProjects.map((p) => formatSafeImageUrl(p.image_url)));
      setPhotoIndex(fallbackIndex);
    }
  };

  useEffect(() => {
    if (photoIndex >= 0) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [photoIndex]);

  return (
    <section className="project-page space-top space-extra-bottom">
      <div className="container">
        {/* Category Filter Tabs */}
        <div className="portfolio-filter-tab text-center mb-50">
          <div className="tab-menu" style={{ display: 'inline-flex', flexWrap: 'wrap', gap: '8px', justifyContent: 'center' }}>
            {categories.map((c) => (
              <button
                key={c.key}
                type="button"
                onClick={() => setSelectedCategory(c.key)}
                className={`btn ${selectedCategory === c.key ? 'style3' : 'style2'}`}
                style={{
                  padding: '8px 20px',
                  fontSize: '13px',
                  fontWeight: 700,
                  borderRadius: '50px',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  border: selectedCategory === c.key ? 'none' : '1px solid #e2e8f0',
                }}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        {filteredProjects.length === 0 ? (
          <div className="text-center" style={{ padding: '48px 16px', color: '#64748b' }}>
            <p style={{ fontSize: '15px', marginBottom: '0' }}>
              Belum ada portofolio pada kategori ini.
            </p>
          </div>
        ) : (
          <div className="row gy-40 justify-content-center">
            {filteredProjects.map((item, index) => {
              const numLabel = index + 1 < 10 ? `0${index + 1}` : `${index + 1}`;
              const catLabel = item.subcategory || getPortfolioCategoryLabel(item.category);
              const metaSub = [catLabel, item.location].filter(Boolean).join(' • ');

              return (
                <div className="col-md-6 col-lg-4" key={item.id || index}>
                  <div className="portfolio-card style2">
                    <div className="portfolio-card-thumb" style={{ height: '270px', overflow: 'hidden' }}>
                      <img
                        src={formatSafeImageUrl(item.image_url)}
                        alt={item.title}
                        loading="lazy"
                        decoding="async"
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                      <span className="portfolio-card-number">{numLabel}</span>
                      <button
                        type="button"
                        className="icon-btn popup-image"
                        onClick={() => handleOpen(item, index)}
                        title="Perbesar Foto"
                      >
                        <i className="ri-eye-line"></i>
                      </button>
                    </div>
                    <div className="portfolio-card-details">
                      <span className="portfolio-card-subtitle">{metaSub}</span>
                      <h4 className="portfolio-card-title">
                        <Link href={waHref} target="_blank">
                          {item.title}
                        </Link>
                      </h4>
                      <p className="portofolio-card-text">
                        {item.description ||
                          (item.client_name
                            ? `Klien: ${item.client_name} • Dikerjakan oleh Tim Halo Bangun`
                            : 'Dikerjakan oleh Tim Halo Bangun')}
                      </p>
                      <Link href={waHref} target="_blank" className="btn-with-icon">
                        KONSULTASI PROYEK INI
                        <span className="btn-icon">
                          <i className="ri-arrow-right-up-line"></i>
                        </span>
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <div className="text-center mt-50">
          <p style={{ color: '#64748b', fontSize: '14px', marginBottom: '16px' }}>
            Punya rencana membangun hunian atau merenovasi tempat usaha Anda?
          </p>
          <Link href={waHref} target="_blank" className="btn style3">
            KONSULTASIKAN PROYEK ANDA SEKARANG <i className="ri-whatsapp-line ms-1"></i>
          </Link>
        </div>
      </div>

      {photoIndex >= 0 && lightboxImages.length > 0 && (
        <Lightbox
          mainSrc={lightboxImages[photoIndex]}
          nextSrc={lightboxImages[(photoIndex + 1) % lightboxImages.length]}
          prevSrc={lightboxImages[(photoIndex + lightboxImages.length - 1) % lightboxImages.length]}
          onCloseRequest={() => setPhotoIndex(-1)}
          onMovePrevRequest={() =>
            setPhotoIndex((photoIndex + lightboxImages.length - 1) % lightboxImages.length)
          }
          onMoveNextRequest={() => setPhotoIndex((photoIndex + 1) % lightboxImages.length)}
        />
      )}
    </section>
  );
};

export default Project;
