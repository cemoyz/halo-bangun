import React from 'react';
import Link from 'next/link';
import HeaderOne from '@/sections/Common/Header/HeaderOne';
import FooterTwo from '@/sections/Common/Footer/FooterTwo';
import Scroll from '@/sections/Common/Scroll';
import FloatingWhatsApp from '@/components/public/FloatingWhatsApp';
import { getCachedLandingContent } from '@/lib/publicQueries';
import { getAllServices } from '@/lib/servicesData';

export const revalidate = 60;

export const metadata = {
  title: 'Layanan Kami - Halo Bangun || Desain Arsitektur, Konstruksi, Renovasi & Izin PBG',
  description:
    'Daftar layanan resmi Halo Bangun: Desain Arsitektur, Konstruksi Bangunan Baru, Renovasi, dan Pengurusan Izin PBG.',
};

export default async function LayananIndexPage() {
  const [content, services] = await Promise.all([
    getCachedLandingContent(),
    Promise.resolve(getAllServices()),
  ]);

  return (
    <div style={{ overflow: 'hidden' }}>
      <HeaderOne socialsData={content?.socials} />

      <div
        className="breadcumb-wrapper"
        style={{ backgroundImage: "url('/main-assets/img/bg/breadcrumb-bg.png')" }}
      >
        <div
          className="section-animation-shape1-1 shape-mockup animation-infinite"
          data-top="0"
          style={{ backgroundImage: "url('/main-assets/img/shape/global-line-shape1.png')" }}
        ></div>
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="breadcumb-content">
                <h1 className="breadcumb-title">Layanan Halo Bangun</h1>
                <ul className="breadcumb-menu item-decoration">
                  <li>
                    <Link href="/">
                      <i className="ri-home-4-fill"></i> BERANDA
                    </Link>
                  </li>
                  <li className="active">LAYANAN</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section className="service-area-1 space overflow-hidden" style={{ backgroundImage: "url('/main-assets/img/bg/service-bg1-1.png')", paddingBottom: '120px' }}>
        <div className="container">
          <div className="title-area text-center mb-45">
            <span className="sub-title">
              <img src="/main-assets/img/icon/section-subtitle-icon.svg" alt="icon" /> PILAR LAYANAN UTAMA
            </span>
            <h2 className="sec-title">Solusi Terpadu dari Perencanaan Hingga Legalitas</h2>
            <p className="sec-text" style={{ maxWidth: '680px', margin: '10px auto 0' }}>
              Pilih layanan yang Anda butuhkan untuk mempelajari detail lingkup pekerjaan, alur proses, dokumen yang diterima, dan konsultasi langsung.
            </p>
          </div>

          <div className="row gy-30 gx-30">
            {services.map((svc, idx) => (
              <div className="col-lg-6" key={svc.slug}>
                <div className="service-card" style={{ height: 'calc(100% - 25px)' }}>
                  <div className="service-card-shadow-text">0{idx + 1}</div>
                  <div className="service-card_content">
                    <div className="service-card_icon">
                      <img src={svc.highlights[0]?.icon || '/main-assets/img/icon/service-icon1-1.png'} alt={svc.title} />
                    </div>
                    <h3 className="service-card_title">
                      <Link href={`/layanan/${svc.slug}`}>{svc.title}</Link>
                    </h3>
                    <p className="service-card_text">{svc.shortDescription}</p>
                    <div className="btn-wrap">
                      <div className="icon-btn">
                        <i className="ri-arrow-right-up-line"></i>
                      </div>
                      <Link href={`/layanan/${svc.slug}`} className="btn">
                        Lihat Detail <i className="ri-arrow-right-up-line"></i>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FooterTwo data={content?.footer} socialsData={content?.socials} />
      <Scroll />
      <FloatingWhatsApp phoneNumber={content?.footer?.phone} />
    </div>
  );
}
