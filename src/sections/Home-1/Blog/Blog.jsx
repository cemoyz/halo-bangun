'use client';

import Link from 'next/link';
import Slider from 'react-slick';
import { formatSafeImageUrl } from '@/lib/imgbb';

const fallbackArticles = [
  {
    id: 101,
    slug: 'panduan-material-konstruksi-tahan-gempa-yogyakarta',
    title: 'Panduan Memilih Material Konstruksi Tahan Gempa di Yogyakarta',
    excerpt:
      'Struktur tahan gempa memerlukan kesesuaian ikatan kolom praktis, pembesian standar SNI, dan pondasi tanah yang stabil.',
    category: 'Teknik Konstruksi',
    cover_image: '/main-assets/img/blog/blog_1_1.png',
    published_at: '2026-02-15T00:00:00.000Z',
    author: { name: 'Tim Arsitek Halo Bangun' },
  },
  {
    id: 102,
    slug: 'syarat-pengurusan-pbg-diy-yogyakarta',
    title: 'Langkah dan Syarat Pengurusan PBG di Wilayah Sleman & Bantul',
    excerpt:
      'Syarat administrasi, gambar teknis, dan tahapan resmi pengurusan Persetujuan Bangunan Gedung (PBG) di SIMBG.',
    category: 'Legalitas & PBG',
    cover_image: '/main-assets/img/blog/blog_1_2.png',
    published_at: '2026-02-10T00:00:00.000Z',
    author: { name: 'Tim Legal Halo Bangun' },
  },
  {
    id: 103,
    slug: 'mengenal-kurva-s-transparansi-proyek-halo-bangun',
    title: 'Mengenal Kurva S: Pemantauan Proyek Transparan Halo Bangun',
    excerpt:
      'Grafik akumulasi persentase bobot rencana kerja vs realisasi nyata di lapangan untuk mengontrol termin dan progres.',
    category: 'Manajemen Proyek',
    cover_image: '/main-assets/img/blog/blog_1_3.png',
    published_at: '2026-01-28T00:00:00.000Z',
    author: { name: 'Project Manager' },
  },
];

const Blog = ({ items = [] }) => {
  const articleList = Array.isArray(items) && items.length > 0 ? items : fallbackArticles;

  const settings = {
    infinite: articleList.length > 3,
    slidesToShow: Math.min(3, Math.max(1, articleList.length)),
    slidesToScroll: 1,
    autoplay: articleList.length > 3,
    speed: 1500,
    autoplaySpeed: 5000,
    dots: false,
    arrows: false,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: Math.min(2, Math.max(1, articleList.length)),
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <section className="blog-area-1 space shape-mockup-wrap" id="blog-sec">
      <div
        className="section-animation-shape1-1 shape-mockup animation-infinite background-image"
        style={{ backgroundImage: "url('/main-assets/img/shape/global-line-shape1.png')", top: '0px' }}
      ></div>
      <div className="container">
        <div className="row justify-content-lg-between justify-content-center align-items-center">
          <div className="col-lg-6">
            <div className="title-area content-text-extra-style">
              <span className="sub-title">
                <img src="/main-assets/img/icon/section-subtitle-icon.svg" alt="img" />
                Artikel &amp; Edukasi
              </span>
              <h2 className="sec-title">Wawasan &amp; Tips Konstruksi Terkini</h2>
            </div>
          </div>
          <div className="col-md-auto">
            <div className="sec-btn">
              <Link href="/articles" className="btn style-border">
                Lihat Semua Artikel <i className="ri-arrow-right-up-line"></i>
              </Link>
            </div>
          </div>
        </div>

        <Slider {...settings} className="row global-carousel blog-slider slider-shadow slick-initialized slick-slider">
          {articleList.map((art, idx) => {
            const pubDate = new Date(art.published_at || art.createdAt || Date.now());
            const day = pubDate.getDate().toString().padStart(2, '0');
            const month = pubDate.toLocaleDateString('id-ID', { month: 'short' }).toUpperCase();
            const year = pubDate.getFullYear();
            const imgSrc = formatSafeImageUrl(art.cover_image || `/main-assets/img/blog/blog_1_${(idx % 3) + 1}.png`);

            return (
              <div className="col-md-6 col-lg-4" key={art.id || art.slug || idx}>
                <div className="blog-card slider-padding">
                  <div className="blog-img" style={{ height: '240px', overflow: 'hidden' }}>
                    <img src={imgSrc} alt={art.title} loading="lazy" decoding="async" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    <div className="blog-date">
                      <Link href={`/articles/${art.slug}`}>
                        <span>{day}</span>
                        {month}
                      </Link>
                      <div className="year">{year}</div>
                    </div>
                  </div>
                  <div className="blog-content">
                    <div className="blog-meta">
                      <Link href={`/articles/${art.slug}`}>{art.author?.name || 'Tim Halo Bangun'}</Link>
                      <Link href={`/articles/${art.slug}`}>{art.category || 'Edukasi Konstruksi'}</Link>
                    </div>
                    <h3 className="blog-title">
                      <Link href={`/articles/${art.slug}`}>{art.title}</Link>
                    </h3>
                    <p className="blog-text">
                      {art.excerpt || (art.content ? `${art.content.slice(0, 110)}...` : 'Baca panduan lengkap dari tim Halo Bangun.')}
                    </p>
                    <Link href={`/articles/${art.slug}`} className="btn">
                      Baca Selengkapnya <i className="ri-arrow-right-up-line"></i>
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </Slider>
      </div>
    </section>
  );
};

export default Blog;
