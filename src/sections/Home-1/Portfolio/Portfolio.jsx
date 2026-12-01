'use client';

import React, { useEffect, useState } from 'react';
import Slider from 'react-slick';
import Lightbox from 'react-image-lightbox';
import 'react-image-lightbox/style.css';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import Link from 'next/link';
import { formatSafeImageUrl } from '@/lib/imgbb';
import { getPortfolioCategoryLabel } from '@/lib/contentLabels';

const fallbackItems = [
  {
    id: 1,
    image_url: '/main-assets/img/project/project1_1.png',
    category: 'PEMBANGUNAN_RENOVASI',
    subcategory: 'Rumah Tinggal',
    title: 'Rumah Ibu Theresia - Sleman',
    location: 'Sleman, D.I. Yogyakarta',
  },
  {
    id: 2,
    image_url: '/main-assets/img/project/project1_2.png',
    category: 'DESAIN_ARSITEKTUR',
    subcategory: 'Cluster & Hunian',
    title: 'Ndalem Sukoharjo 1 & 2',
    location: 'Sukoharjo, Jawa Tengah',
  },
  {
    id: 3,
    image_url: '/main-assets/img/project/project1_3.png',
    category: 'PEMBANGUNAN_RENOVASI',
    subcategory: 'Café & Komersial',
    title: 'Café Mas Reza Sambilegi',
    location: 'Sambilegi, Sleman',
  },
];

const Portfolio = ({ items = [] }) => {
  const [photoIndex, setPhotoIndex] = useState(-1);
  const portfolioList = Array.isArray(items) && items.length > 0 ? items : fallbackItems;
  const images = portfolioList.map((p) => formatSafeImageUrl(p.image_url || p.image || '/main-assets/img/project/project1_1.png'));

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

  const settings = {
    dots: true,
    focusOnSelect: true,
    infinite: portfolioList.length > 1,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    centerMode: portfolioList.length > 1,
    centerPadding: '20%',
    autoplay: portfolioList.length > 1,
    speed: 1500,
    autoplaySpeed: 5000,
    responsive: [
      {
        breakpoint: 768,
        settings: {
          centerMode: false,
          centerPadding: '0%',
          dots: true,
        },
      },
      {
        breakpoint: 767,
        settings: {
          centerMode: false,
          centerPadding: '0%',
          dots: true,
        },
      },
    ],
  };

  return (
    <div className="portfolio-area-1 space">
      <div className="container">
        <div className="title-area text-center">
          <span className="sub-title">
            <img src="/main-assets/img/icon/section-subtitle-icon.svg" alt="img" /> Portofolio Pilihan
          </span>
          <h2 className="sec-title">Karya &amp; Dokumentasi Proyek Nyata</h2>
          <p className="sec-text">
            Eksplorasi portofolio desain arsitektur, pembangunan baru, dan renovasi Halo Bangun di D.I. Yogyakarta, Jateng &amp; Jabar.
          </p>
        </div>
        <div className="portfolio-slider1 overflow-hidden">
          <Slider {...settings}>
            {portfolioList.map((item, index) => {
              const imgSrc = formatSafeImageUrl(item.image_url || item.image || '/main-assets/img/project/project1_1.png');
              const catText = item.subcategory || getPortfolioCategoryLabel(item.category);
              const metaText = item.location || item.client_name || getPortfolioCategoryLabel(item.category);

              return (
                <div key={item.id || index}>
                  <div className="portfolio-card hb-portfolio-card">
                    <div className="portfolio-card-thumb">
                      <img src={imgSrc} alt={item.title} loading="lazy" decoding="async" />
                      <button
                        type="button"
                        className="icon-btn popup-image"
                        onClick={() => setPhotoIndex(index)}
                        aria-label={`Lihat foto ${item.title}`}
                      >
                        <i className="ri-eye-line"></i>
                      </button>
                    </div>
                    <div className="portfolio-card-details">
                      <div className="media-left">
                        <span className="portfolio-card-subtitle">{catText}</span>
                        <h4 className="portfolio-card-title">
                          <Link href="/portfolio">{item.title}</Link>
                        </h4>
                        <p className="portofolio-card-text">{metaText}</p>
                      </div>
                    </div>
                    <Link href="/portfolio" className="btn">
                      Lihat Portofolio <i className="ri-arrow-right-up-line"></i>
                    </Link>
                  </div>
                </div>
              );
            })}
          </Slider>
        </div>
      </div>

      {photoIndex >= 0 && images.length > 0 && (
        <Lightbox
          mainSrc={images[photoIndex]}
          nextSrc={images[(photoIndex + 1) % images.length]}
          prevSrc={images[(photoIndex + images.length - 1) % images.length]}
          onCloseRequest={() => setPhotoIndex(-1)}
          onMovePrevRequest={() => setPhotoIndex((photoIndex + images.length - 1) % images.length)}
          onMoveNextRequest={() => setPhotoIndex((photoIndex + 1) % images.length)}
        />
      )}
    </div>
  );
};

export default Portfolio;
