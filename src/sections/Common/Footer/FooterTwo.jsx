"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { DEFAULT_LANDING_DATA } from "@/lib/landingContent";
import { getActiveSocialLinks } from "@/lib/socials";

const FooterTwo = ({ data = undefined, socialsData = undefined }) => {
    const [footerData, setFooterData] = useState(data || DEFAULT_LANDING_DATA.footer);
    const [remoteSocials, setRemoteSocials] = useState(socialsData || null);

    useEffect(() => {
        if (data) setFooterData(data);
        if (socialsData) setRemoteSocials(socialsData);
        if (data && socialsData) return;

        fetch('/api/landing-content')
            .then((res) => res.json())
            .then((json) => {
                if (json.success && json.data) {
                    if (!data && json.data.footer) setFooterData(json.data.footer);
                    if (!socialsData && json.data.socials) setRemoteSocials(json.data.socials);
                }
            })
            .catch(() => {});
    }, [data, socialsData]);

    const activeFooter = footerData || DEFAULT_LANDING_DATA.footer;
    const waLink = activeFooter.whatsapp || `https://wa.me/62${(activeFooter.phone || '082135450404').replace(/^0/, '').replace(/[^0-9]/g, '')}`;
    const activeSocials = getActiveSocialLinks(remoteSocials, activeFooter.socials);

    return (
        <div>
            <footer
                className="footer-wrapper footer-layout1 background-image"
                style={{ backgroundImage: "url('/main-assets/img/bg/footer-bg1-1.png')" }}
            >
                <div className="container">
                    <div className="footer-top-1">
                        <div className="footer-logo">
                            <Link href="/">
                                <img
                                    src="/main-assets/img/logoputih.png"
                                    alt={activeFooter.companyName || "Halo Bangun"}
                                    style={{ height: '48px', width: 'auto', maxWidth: '220px' }}
                                />
                            </Link>
                        </div>
                        <div className="subscribe-box">
                            <p className="subscribe-box_text">
                                Dapatkan info edukasi konstruksi, tren arsitektur & promo pembangunan terbaru.
                            </p>
                            <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
                                <input
                                    className="form-control"
                                    type="email"
                                    placeholder="Masukkan email Anda..."
                                    required
                                />
                                <button type="submit" className="btn btn-footer-two style2">
                                    LANGGANAN<i className="ri-arrow-right-up-line"></i>
                                </button>
                            </form>
                        </div>
                    </div>
                    <div className="widget-area">
                        <div className="row justify-content-between gy-40">
                            <div className="col-md-6 col-xl-4">
                                <div className="widget widget-about footer-widget">
                                    <h3 className="widget_title">{activeFooter.companyName || "Halo Bangun"}</h3>
                                    <p className="about-text">
                                        {activeFooter.tagline || "Perusahaan jasa konstruksi, arsitektur, dan renovasi terpercaya dengan standar mutu SNI, garansi tertulis, serta monitoring proyek berbasis Kurva S dan live CCTV."}
                                    </p>
                                    <h5 className="about-subtitle">JAM OPERASIONAL</h5>
                                    <p className="about-text">
                                        <span className="text-theme">{activeFooter.operationalHours || "Senin – Sabtu: 08:00 – 21:00 WIB"}</span>
                                    </p>
                                </div>
                            </div>
                            <div className="col-md-6 col-xl-4">
                                <div className="widget footer-widget widget-contact">
                                    <h3 className="widget_title">Kantor D.I. Yogyakarta</h3>
                                    <p className="contact-text">
                                        {activeFooter.addressYogyakarta || "Jl. Palagan Tentara Pelajar Km. 9, Sleman, D.I. Yogyakarta"}
                                    </p>
                                    <h3 className="widget_title" style={{ marginTop: '16px' }}>Kantor Jawa Barat</h3>
                                    <p className="footer-text">
                                        {activeFooter.addressJawaBarat || "Jl. Raya Pajajaran No. 88, Bogor, Jawa Barat"}
                                    </p>
                                    {activeFooter.email && (
                                        <p className="footer-text" style={{ marginTop: '8px' }}>
                                            <i className="ri-mail-line me-1"></i> {activeFooter.email}
                                        </p>
                                    )}
                                </div>
                            </div>
                            <div className="col-md-6 col-xl-auto">
                                <div className="widget footer-widget">
                                    <h3 className="widget_title">Kontak WhatsApp</h3>
                                    <p className="footer-text">
                                        <a href={waLink} target="_blank" rel="noopener noreferrer" style={{ color: '#22c55e', fontWeight: 700 }}>
                                            <i className="ri-whatsapp-line me-1"></i>{activeFooter.phone || "0821-3545-0404"}
                                        </a>
                                    </p>
                                    <h3 className="widget_title mt-3">Portal Klien</h3>
                                    <p className="footer-text">
                                        <Link href="/login" style={{ color: '#f97316' }}>
                                            Masuk ke Ruang Klien ↗
                                        </Link>
                                    </p>
                                    {activeSocials.showInFooter && activeSocials.items.length > 0 && (
                                        <>
                                            <h3 className="widget_title mt-3">Media Sosial</h3>
                                            <div className="social-btn style2">
                                                {activeSocials.items.map((item) => (
                                                    <a key={item.id} href={item.url} target="_blank" rel="noopener noreferrer" aria-label={item.label} title={item.label}>
                                                        <i className={item.iconClass}></i>
                                                    </a>
                                                ))}
                                            </div>
                                        </>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="container">
                    <div className="copyright-wrap">
                        <div className="row gy-3 justify-content-md-between justify-content-center">
                            <div className="col-auto align-self-center">
                                <p className="copyright-text text-center">
                                    {activeFooter.copyright || "© 2026 Halo Bangun. Seluruh Hak Cipta Dilindungi."}
                                </p>
                            </div>
                            <div className="col-auto">
                                <div className="footer-links">
                                    <Link href="/about">Tentang Kami</Link>
                                    <Link href="/service">Layanan</Link>
                                    <Link href="/contact">Kontak</Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default FooterTwo;
