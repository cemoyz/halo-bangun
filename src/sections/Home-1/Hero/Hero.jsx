"use client";

import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";
import Slider from "react-slick";
import { DEFAULT_LANDING_DATA } from "@/lib/landingContent";
import { formatSafeImageUrl } from "@/lib/imgbb";

const Hero = ({ data }) => {
  const heroData = data || DEFAULT_LANDING_DATA.hero;
  const [currentSlide, setCurrentSlide] = useState(0);
  const sliderRef = useRef(null);

  const goToPrev = () => {
    if (sliderRef.current) {
      sliderRef.current.slickPrev();
    }
  };

  const goToNext = () => {
    if (sliderRef.current) {
      sliderRef.current.slickNext();
    }
  };

  const bgImg = formatSafeImageUrl(heroData.backgroundImage || '/main-assets/img/hero/hero_bg_1_1.png');
  const statsNumberText = heroData.statsNumber !== undefined ? String(heroData.statsNumber).trim() : '150+';
  const statsLabelText = heroData.statsLabel !== undefined ? String(heroData.statsLabel).trim() : 'Proyek Selesai Tepat Waktu';
  const showHighlightCard = heroData.showHighlight !== false && (Boolean(statsNumberText) || Boolean(statsLabelText));

  const slidesList = [
    {
      key: 'slide-1',
      badgeText: heroData.badgeText,
      title: heroData.title || DEFAULT_LANDING_DATA.hero.title,
      subtitle: heroData.subtitle || DEFAULT_LANDING_DATA.hero.subtitle,
      primaryText: heroData.primaryButtonText || 'Konsultasi Proyek via WA',
      primaryLink: heroData.primaryButtonLink || 'https://wa.me/6282135450404',
      primaryIcon: 'ri-whatsapp-line',
      secondaryText: heroData.secondaryButtonText || 'Portal Klien',
      secondaryLink: heroData.secondaryButtonLink || '/login',
      secondaryIcon: 'ri-dashboard-line',
      thumbImage: formatSafeImageUrl(heroData.bannerImage1 || '/main-assets/img/hero/hero_thumb_1_1.png'),
    },
    ...(heroData.slide2Enabled !== false
      ? [
          {
            key: 'slide-2',
            badgeText: '',
            title: heroData.slide2Title || DEFAULT_LANDING_DATA.hero.slide2Title,
            subtitle: heroData.slide2Subtitle || DEFAULT_LANDING_DATA.hero.slide2Subtitle,
            primaryText: heroData.slide2ButtonText || 'Portofolio Proyek',
            primaryLink: heroData.slide2ButtonLink || '/portfolio',
            primaryIcon: 'ri-arrow-right-up-line',
            secondaryText: '',
            secondaryLink: '',
            secondaryIcon: '',
            thumbImage: formatSafeImageUrl(heroData.bannerImage2 || '/main-assets/img/hero/hero_thumb_1_2.png'),
          },
        ]
      : []),
    ...(heroData.slide3Enabled !== false
      ? [
          {
            key: 'slide-3',
            badgeText: '',
            title: heroData.slide3Title || DEFAULT_LANDING_DATA.hero.slide3Title,
            subtitle: heroData.slide3Subtitle || DEFAULT_LANDING_DATA.hero.slide3Subtitle,
            primaryText: heroData.slide3ButtonText || 'Masuk Portal Klien',
            primaryLink: heroData.slide3ButtonLink || '/login',
            primaryIcon: 'ri-arrow-right-up-line',
            secondaryText: '',
            secondaryLink: '',
            secondaryIcon: '',
            thumbImage: formatSafeImageUrl(heroData.bannerImage3 || '/main-assets/img/hero/hero_thumb_1_3.png'),
          },
        ]
      : []),
  ];

  const totalSlides = slidesList.length;

  const settings = {
    dots: false,
    infinite: totalSlides > 1,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: totalSlides > 1,
    autoplaySpeed: 5000,
    arrows: false,
    fade: true,
    beforeChange: (_current, next) => setCurrentSlide(next),
  };

  return (
    <div
      className={`hero-wrapper hero-1 shape-mockup-wrap background-image${showHighlightCard ? '' : ' hb-hero-no-highlight'}`}
      id="hero"
      style={{ backgroundImage: `url('${bgImg}')` }}
    >
      {/* Slider */}
      <Slider {...settings} ref={sliderRef} className="hero-slider1">
        {slidesList.map((slide, idx) => (
          <div className="hero-slide" key={slide.key}>
            <div className="container">
              <div className="row">
                <div className="col-lg-6">
                  <div className="hero-style1">
                    {slide.badgeText && (
                      <span
                        className="hb-hero-badge"
                        style={{
                          display: 'inline-block',
                          background: 'rgba(249, 115, 22, 0.2)',
                          color: '#fb923c',
                          border: '1px solid rgba(249, 115, 22, 0.4)',
                          padding: '4px 12px',
                          borderRadius: '20px',
                          fontSize: '12px',
                          fontWeight: 700,
                          letterSpacing: '0.5px',
                          marginBottom: '16px',
                        }}
                      >
                        {slide.badgeText}
                      </span>
                    )}
                    <h1 className="hero-title text-white">{slide.title}</h1>
                    <p className="hero-text text-white">{slide.subtitle}</p>
                    <div className="btn-group hb-hero-btn-group">
                      <Link href={slide.primaryLink} className="btn style2">
                        {slide.primaryText} <i className={slide.primaryIcon}></i>
                      </Link>
                      {slide.secondaryText && slide.secondaryLink && (
                        <Link href={slide.secondaryLink} className="btn" style={{ background: '#f97316', color: '#fff' }}>
                          {slide.secondaryText} <i className={slide.secondaryIcon}></i>
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="hero-thumb text-center">
              <img
                src={slide.thumbImage}
                alt={slide.title}
                fetchPriority={idx === 0 ? 'high' : undefined}
                loading={idx === 0 ? 'eager' : 'lazy'}
                decoding="async"
              />
            </div>
          </div>
        ))}
      </Slider>

      {/* Custom navigation */}
      {totalSlides > 1 && (
        <div className="slider-controller-wrap">
          <div className="slider-btn-wrap">
            <div className="icon-box">
              <button onClick={goToPrev} className="slick-arrow default" aria-label="Slide Sebelumnya">
                <i className="ri-arrow-left-down-line"></i>
              </button>
              <button onClick={goToNext} className="slick-arrow default" aria-label="Slide Berikutnya">
                <i className="ri-arrow-right-up-line"></i>
              </button>
            </div>
            <div className="slides-numbers">
              <span className="active">0{currentSlide + 1}</span> /
              <span className="total">0{totalSlides}</span>
            </div>
          </div>
        </div>
      )}

      {/* Other elements */}
      <div className="hero-bg-shape1-1"></div>
      <div className="hero-bg-shape1-2"></div>
      <div className="section-animation-shape1-1 shape-mockup animation-infinite background-image" style={{ backgroundImage: "url('/main-assets/img/shape/global-line-shape1.png')" }}>
      </div>
      <div className="section-animation-shape1-2 shape-mockup animation-infinite background-image" style={{ backgroundImage: "url('/main-assets/img/shape/global-line-shape1.png')" }}>
      </div>

      <div className="hero-shape1-1 shape-mockup movingX">
        <img src="/main-assets/img/hero/hero_shape_1_1.png" alt="img" />
      </div>

      {/* hero wrapper highlight */}
      {showHighlightCard && (
        <div
          className="hero-experience-wrap"
          style={{
            backgroundImage: "url('/main-assets/img/hero/hero_experience_wrap_bg_1_1.png')",
          }}
        >
          <span className="shadow-text">Halo Bangun</span>
          <div className="hero-experience-icon">
            <img src="/main-assets/img/hero/hero_experience_wrap_icon_1_1.png" alt="img" />
          </div>
          {statsNumberText && (
            <h2 className="hero-experience-counter">
              <span className="counter-number">
                {statsNumberText}
              </span>
            </h2>
          )}
          {statsLabelText && (
            <p className="hero-experience-text">{statsLabelText}</p>
          )}
          <div className="media">
            <div className="icon">
              <img src="/main-assets/img/hero/hero_experience_wrap_icon_1_2.png" alt="img" />
            </div>
            <Link className="link-btn link-text" href="/about">
              Pelajari Profil <img src="/main-assets/img/icon/long-arrow-right.png" alt="img" />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default Hero;
