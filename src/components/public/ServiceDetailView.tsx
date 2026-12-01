'use client';

import React from 'react';
import Link from 'next/link';
import { Accordion } from 'react-bootstrap';
import { SERVICE_MENU_ITEMS, type ServiceDetailData } from '@/lib/servicesData';

interface ServiceDetailViewProps {
  service: ServiceDetailData;
  phoneNumber?: string;
}

export default function ServiceDetailView({
  service,
  phoneNumber = '082135450404',
}: ServiceDetailViewProps) {
  const cleanPhone = phoneNumber.replace(/^0/, '62').replace(/[^0-9]/g, '');
  const waHref = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(service.whatsappMessage)}`;

  return (
    <>
      {/* Breadcrumb */}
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
                <h1 className="breadcumb-title">{service.title}</h1>
                <ul className="breadcumb-menu item-decoration">
                  <li>
                    <Link href="/">
                      <i className="ri-home-4-fill"></i> BERANDA
                    </Link>
                  </li>
                  <li>
                    <Link href="/layanan">LAYANAN</Link>
                  </li>
                  <li className="active">{service.menuLabel.toUpperCase()}</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <section className="service-details-area space-top space-bottom overflow-hidden">
        <div className="container">
          <div className="row gy-40 gx-40">
            {/* Main Column */}
            <div className="col-lg-8">
              <div className="single-page">
                <div
                  className="service-thumb mb-35"
                  style={{ borderRadius: '12px', overflow: 'hidden', maxHeight: '440px' }}
                >
                  <img
                    className="w-100"
                    src={service.heroImage}
                    alt={service.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>

                <span className="sub-title" style={{ marginBottom: '10px', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                  <img src="/main-assets/img/icon/section-subtitle-icon.svg" alt="icon" />
                  {service.badge}
                </span>

                <h2 className="sec-title2 mb-20">{service.overviewTitle}</h2>

                {service.overviewParagraphs.map((para, idx) => (
                  <p key={idx} className={idx === service.overviewParagraphs.length - 1 ? 'mb-35' : 'mb-15'}>
                    {para}
                  </p>
                ))}

                {/* 3 Highlights */}
                <div className="row gy-24 mb-50">
                  {service.highlights.map((item, idx) => (
                    <div className="col-md-4" key={idx}>
                      <div className="service-card style4 h-100" style={{ padding: '24px 20px' }}>
                        <div className="service-card_icon">
                          <img src={item.icon} alt={item.title} />
                        </div>
                        <div className="service-card_content item-decoration">
                          <h4 className="service-card_title" style={{ fontSize: '19px', lineHeight: 1.3 }}>
                            {item.title}
                          </h4>
                          <p className="service-card_text" style={{ fontSize: '14px', marginBottom: 0 }}>
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Process Steps */}
                <div className="mb-50">
                  <div className="title-area mb-25">
                    <h2 className="sec-title2">{service.processTitle}</h2>
                  </div>
                  <div className="process-grid-list style2 service-details-top-extra-space">
                    <div className="process-grid-list-bg-text">PROSES</div>
                    {service.processSteps.map((step) => (
                      <div className="process-grid" key={step.number}>
                        <div className="process-grid-number">{step.number}</div>
                        <div className="process-grid-details">
                          <h3 className="process-grid-title">{step.title}</h3>
                          <p className="process-grid-text">{step.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Deliverables + Secondary Image */}
                <div className="row align-items-center gy-30">
                  <div className="col-md-7">
                    <h2 className="fw-semibold service-text-adjustment mb-15">
                      {service.deliverablesTitle}
                    </h2>
                    <p className="mb-20">{service.deliverablesDescription}</p>
                    <div className="checklist style6">
                      <ul>
                        {service.deliverables.map((item, idx) => (
                          <li key={idx}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <div className="col-md-5">
                    <div style={{ borderRadius: '12px', overflow: 'hidden' }}>
                      <img
                        className="w-100"
                        src={service.secondaryImage}
                        alt={service.deliverablesTitle}
                        style={{ width: '100%', height: '260px', objectFit: 'cover' }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="col-lg-4">
              <aside className="sidebar-area">
                {/* Daftar Layanan Widget */}
                <div
                  className="widget widget_categories"
                  style={{
                    background: '#f8fafc',
                    padding: '28px 24px',
                    borderRadius: '12px',
                    border: '1px solid #e2e8f0',
                    marginBottom: '28px',
                  }}
                >
                  <h3 className="widget_title" style={{ fontSize: '20px', fontWeight: 700, marginBottom: '18px' }}>
                    Semua Layanan
                  </h3>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {SERVICE_MENU_ITEMS.map((item) => {
                      const isActive = item.slug === service.slug;
                      return (
                        <li key={item.slug} style={{ margin: 0 }}>
                          <Link
                            href={item.href}
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                              padding: '12px 16px',
                              borderRadius: '8px',
                              background: isActive ? '#EA5501' : '#ffffff',
                              color: isActive ? '#ffffff' : '#15161C',
                              border: `1px solid ${isActive ? '#EA5501' : '#e2e8f0'}`,
                              fontWeight: isActive ? 700 : 600,
                              fontSize: '14.5px',
                              textDecoration: 'none',
                            }}
                          >
                            <span>{item.label}</span>
                            <i className="ri-arrow-right-up-line"></i>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                {/* Konsultasi WA Card */}
                <div
                  className="widget"
                  style={{
                    background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
                    color: '#ffffff',
                    padding: '28px 24px',
                    borderRadius: '12px',
                    marginBottom: '28px',
                  }}
                >
                  <div style={{ fontSize: '30px', color: '#f97316', marginBottom: '10px' }}>
                    <i className="ri-customer-service-2-line"></i>
                  </div>
                  <h4 style={{ color: '#ffffff', fontSize: '20px', fontWeight: 700, marginBottom: '10px' }}>
                    Konsultasi {service.title}
                  </h4>
                  <p style={{ color: '#cbd5e1', fontSize: '14px', lineHeight: 1.65, marginBottom: '20px' }}>
                    Diskusikan kebutuhan proyek, jadwal survei lokasi, dan estimasi anggaran Anda langsung bersama tim ahli Halo Bangun.
                  </p>
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn style2 w-100"
                    style={{ justifyContent: 'center' }}
                  >
                    Konsultasi via WA <i className="ri-whatsapp-line"></i>
                  </a>
                  <Link
                    href="/login"
                    className="btn w-100 mt-12"
                    style={{
                      background: 'rgba(255,255,255,0.1)',
                      color: '#ffffff',
                      border: '1px solid rgba(255,255,255,0.2)',
                      justifyContent: 'center',
                      marginTop: '12px',
                    }}
                  >
                    Masuk Portal Klien <i className="ri-dashboard-line"></i>
                  </Link>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq-area-1 space-bottom overflow-hidden">
        <div className="container">
          <div className="title-area text-center mb-35">
            <span className="sub-title">
              <img src="/main-assets/img/icon/section-subtitle-icon.svg" alt="icon" /> PERTANYAAN UMUM
            </span>
            <h2 className="sec-title2">FAQ Layanan {service.title}</h2>
          </div>
          <div className="row justify-content-center">
            <div className="col-xl-9">
              <Accordion defaultActiveKey="0" className="accordion-area">
                {service.faqs.map((faq, idx) => (
                  <Accordion.Item eventKey={String(idx)} className="accordion-card" key={idx}>
                    <Accordion.Header className="accordion-decoration">
                      {faq.question}
                    </Accordion.Header>
                    <Accordion.Body>
                      <p className="faq-text mb-0">{faq.answer}</p>
                    </Accordion.Body>
                  </Accordion.Item>
                ))}
              </Accordion>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
