"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import MultiPageMobileMenu from "../MultiPageMobileMenu/MultiPageMobileMenu";
import { getActiveSocialLinks } from "@/lib/socials";

const HeaderOne = ({ socialsData = undefined }) => {
    const [isSticky, setIsSticky] = useState(false);
    const [isPopupOpen, setIsPopupOpen] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isSideBarOpen, setIsSideBarOpen] = useState(false);
    const [stickyHeight, setStickyHeight] = useState(0);
    const [remoteSocials, setRemoteSocials] = useState(socialsData || null);
    const [legacyFooterSocials, setLegacyFooterSocials] = useState(null);
    const sidebarRef = useRef(null);
    const stickyRef = useRef(null);

    useEffect(() => {
        if (socialsData) {
            setRemoteSocials(socialsData);
            return;
        }
        fetch('/api/landing-content')
            .then((res) => res.json())
            .then((json) => {
                if (json.success && json.data) {
                    if (json.data.socials) setRemoteSocials(json.data.socials);
                    if (json.data.footer?.socials) setLegacyFooterSocials(json.data.footer.socials);
                }
            })
            .catch(() => {});
    }, [socialsData]);

    const activeSocials = getActiveSocialLinks(remoteSocials, legacyFooterSocials);


    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 500) {
                if (stickyRef.current && !isSticky) {
                    setStickyHeight(stickyRef.current.offsetHeight);
                }
                setIsSticky(true);
            } else {
                setIsSticky(false);
            }
        };
        window.addEventListener('scroll', handleScroll);
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, [isSticky]);

    const handleSearchPopupOpen = () => {
        setIsPopupOpen(true);
    }
    const handleSearchPopupClose = () => {
        setIsPopupOpen(false);
    }

    const handleMobileMenuOpen = () => {
        setIsMenuOpen(true);
    }
    const handleSideBarClose = () => {
        setIsSideBarOpen(false);
    }

    const handleSideBarOpen = () => {
        setIsSideBarOpen(true);
    };

    useEffect(() => {
        function handleClickOutside(event) {
            if (sidebarRef.current && !sidebarRef.current.contains(event.target)) {
                setIsSideBarOpen(false);
            }
        }

        document.addEventListener('mousedown', handleClickOutside);

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [sidebarRef]);


    return (
        <div className="header-decoration">
            <div className={`popup-search-box ${isPopupOpen ? 'show' : ''}`}>
                <button onClick={handleSearchPopupClose} className="searchClose"><i className="ri-close-line"></i></button>
                <form action="#">
                    <input type="text" placeholder="Search Here.." />
                    <button type="submit"><i className="ri-search-line"></i></button>
                </form>
            </div>
            <div className={`sidemenu-wrapper ${isSideBarOpen ? 'show' : ''}`}>
                <div ref={sidebarRef} className="sidemenu-content">
                    <button onClick={handleSideBarClose} className="closeButton sideMenuCls">
                        <i className="ri-close-line"></i>
                    </button>
                    <div className="widget widget-about footer-widget">
                        <div className="footer-logo footer-img">
                            <Link href="/">
                                <img src="/main-assets/img/logohitam.png" alt="Halo Bangun" style={{ height: '42px', width: 'auto' }} />
                            </Link>
                        </div>
                        <p className="about-text mb-4">
                            Halo Bangun adalah penyedia jasa konstruksi, arsitektur, dan renovasi terpercaya dengan RAB mengikat, monitoring Kurva S transparan, dan garansi tertulis.
                        </p>

                        <p className="footer-text">
                            <Link href="https://wa.me/6282135450404" target="_blank">
                                <i className="ri-phone-line space-right-sidebar-icon"></i>0821-3545-0404
                            </Link>
                        </p>
                        <p className="contact-text">
                            <i className="ri-map-pin-line space-right-sidebar-icon"></i> D.I. Yogyakarta, Jawa Tengah, Jawa Barat
                        </p>
                        <p className="footer-text">
                            <Link href="mailto:halo@halobangun.id">
                                <i className="ri-mail-line space-right-sidebar-icon"></i>halo@halobangun.id
                            </Link>
                        </p>
                        {activeSocials.items.length > 0 && (
                            <div className="social-btn style3 mt-30">
                                {activeSocials.items.map((item) => (
                                    <a key={item.id} href={item.url} target="_blank" rel="noopener noreferrer" aria-label={item.label}>
                                        <i className={item.iconClass}></i>
                                    </a>
                                ))}
                            </div>
                        )}
                        <div className="recent-post-wrap mt-40">
                            <div className="recent-post">
                                <div className="media-img">
                                    <Link href="/articles">
                                        <img src="/main-assets/img/blog/recent-post1.png" alt="Blog Image" width={100} height={100} />
                                    </Link>
                                </div>
                                <div className="media-body">
                                    <h4 className="post-title">
                                        <Link className="text-inherit" href="/articles">Panduan Material Konstruksi Tahan Gempa</Link>
                                    </h4>
                                    <div className="recent-post-meta">
                                        <Link href="/articles">Tim Arsitek</Link>
                                        <Link href="/articles">Teknik Konstruksi</Link>
                                    </div>
                                </div>
                            </div>
                            <div className="recent-post">
                                <div className="media-img">
                                    <Link href="/articles">
                                        <img src="/main-assets/img/blog/recent-post2.png" alt="Blog Image" width={100} height={100} />
                                    </Link>
                                </div>
                                <div className="media-body">
                                    <h4 className="post-title">
                                        <Link className="text-inherit" href="/articles">Syarat Pengurusan PBG di Yogyakarta</Link>
                                    </h4>
                                    <div className="recent-post-meta">
                                        <Link href="/articles">Tim Legal</Link>
                                        <Link href="/articles">Legalitas &amp; PBG</Link>
                                    </div>
                                </div>
                            </div>
                            <div className="recent-post">
                                <div className="media-img">
                                    <Link href="/articles">
                                        <img src="/main-assets/img/blog/recent-post4.png" alt="Blog Image" width={100} height={100} />
                                    </Link>
                                </div>
                                <div className="media-body">
                                    <h4 className="post-title">
                                        <Link className="text-inherit" href="/articles">Mengenal Kurva S Transparansi Proyek</Link>
                                    </h4>
                                    <div className="recent-post-meta">
                                        <Link href="/articles">Project Manager</Link>
                                        <Link href="/articles">Manajemen Proyek</Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <MultiPageMobileMenu isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} showContact={false} socialItems={activeSocials.showInHeader ? activeSocials.items : []}></MultiPageMobileMenu>
            <header className="nav-header header-layout1 header-decoration hb-header-responsive" style={{ minHeight: isSticky && stickyHeight ? `${stickyHeight}px` : undefined }}>
                <div ref={stickyRef} className={`sticky-wrapper ${isSticky ? 'sticky' : ''}`}>
                    <div className="hb-header-shell">
                        {/* Left Logo Slot */}
                        <div className="hb-header-logo-slot">
                            <Link href="/" className="hb-header-logo-link">
                                <img src="/main-assets/img/logohitam.png" alt="Halo Bangun" />
                            </Link>
                        </div>

                        {/* Center Stack: Top Info Bar + Main Menu Row */}
                        <div className="hb-header-center">
                            <div className="header-top d-none d-md-block">
                                <div className="hb-header-top-inner">
                                    {activeSocials.showInHeader && activeSocials.items.length > 0 && (
                                        <div className="hb-header-top-left d-none d-lg-flex">
                                            <div className="social-links">
                                                {activeSocials.items.map((item) => (
                                                    <a key={item.id} href={item.url} target="_blank" rel="noopener noreferrer" aria-label={item.label} title={item.label}>
                                                        <i className={item.iconClass}></i>
                                                    </a>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                    <div className="hb-header-top-right">
                                        <div className="header-links ps-0">
                                            <ul>
                                                <li><i className="ri-time-line"></i><span>Senin - Minggu / 08.00 - 21.00 WIB</span></li>
                                                <li><i className="ri-map-pin-line"></i><span>D.I. Yogyakarta, Jateng & Jabar</span></li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="menu-area hb-menu-area">
                                <nav className="main-menu d-none d-lg-block">
                                    <ul>
                                        <li>
                                            <Link href="/">BERANDA</Link>
                                        </li>
                                        <li>
                                            <Link href="/about">TENTANG KAMI</Link>
                                        </li>
                                        <li className="menu-item-has-children">
                                            <Link href="/layanan">LAYANAN</Link>
                                            <ul className="sub-menu">
                                                <li><Link href="/layanan/desain-arsitektur">Desain Arsitektur</Link></li>
                                                <li><Link href="/layanan/konstruksi">Konstruksi</Link></li>
                                                <li><Link href="/layanan/renovasi">Renovasi</Link></li>
                                                <li><Link href="/layanan/pengurusan-izin-pbg">Pengurusan Izin PBG</Link></li>
                                            </ul>
                                        </li>
                                        <li>
                                            <Link href="/portfolio">PORTOFOLIO</Link>
                                        </li>
                                        <li>
                                            <Link href="/articles">ARTIKEL</Link>
                                        </li>
                                        <li>
                                            <Link href="/login" style={{ color: '#f97316', fontWeight: 700 }}><i className="ri-user-shared-line me-1"></i>PORTAL KLIEN</Link>
                                        </li>
                                    </ul>
                                </nav>

                                <div className="hb-header-actions">
                                    <div className="header-button d-none d-xl-flex">
                                        <Link href="/login" className="btn header-one-extra-style">PORTAL LOGIN <i className="ri-arrow-right-up-line"></i></Link>
                                        <button onClick={handleSearchPopupOpen} type="button" className="search-btn searchBoxToggler simple-icon" aria-label="Cari">
                                            <i className="ri-search-line"></i>
                                        </button>
                                        <button onClick={handleSideBarOpen} type="button" className="sidebar-btn sideMenuToggler simple-icon" aria-label="Info Perusahaan">
                                            <i className="ri-grid-fill"></i>
                                        </button>
                                    </div>
                                    <div className="d-none d-lg-flex d-xl-none hb-tablet-icons">
                                        <button onClick={handleSearchPopupOpen} type="button" className="search-btn searchBoxToggler simple-icon" aria-label="Cari">
                                            <i className="ri-search-line"></i>
                                        </button>
                                        <button onClick={handleSideBarOpen} type="button" className="sidebar-btn sideMenuToggler simple-icon" aria-label="Info Perusahaan">
                                            <i className="ri-grid-fill"></i>
                                        </button>
                                    </div>
                                    <div className="navbar-right d-inline-flex d-lg-none">
                                        <button onClick={handleMobileMenuOpen} type="button" className="menu-toggle icon-btn" aria-label="Buka Menu">
                                            <i className="ri-menu-line"></i>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right WhatsApp CTA Slot */}
                        <div className="navbar-right-desc d-xxl-flex d-none" style={{ backgroundImage: "url('/main-assets/img/bg/header-1-bg.png')" }}>
                            <div className="icon-btn">
                                <i className="ri-phone-fill"></i>
                            </div>
                            <div className="navbar-right-desc-details">
                                <h6 className="title">Konsultasi WA</h6>
                                <Link className="link" href="https://wa.me/6282135450404" target="_blank">0821-3545-0404</Link>
                            </div>
                        </div>
                    </div>
                </div>
            </header>
        </div >
    );
};

export default HeaderOne; 