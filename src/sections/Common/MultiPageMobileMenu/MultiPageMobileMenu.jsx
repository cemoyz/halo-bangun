"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

const MultiPageMobileMenu = ({ isMenuOpen, setIsMenuOpen, showContact = true, socialItems = [] }) => {
    const [isHomeMenuOpen, setIsHomeMenuOpen] = useState(false);
    const [isMultiPageMenuOpen, setIsMultiPageMenuOpen] = useState(false);
    const [isOnePageMenuOpen, setIsOnePageMenuOpen] = useState(false);
    const [isPagesMenuOpen, setIsPagesMenuOpen] = useState(false);
    const [isProjectMenuOpen, setIsProjectMenuOpen] = useState(false);
    const [isServiceMenuOpen, setIsServiceMenuOpen] = useState(false);
    const [isShopMenuOpen, setIsShopMenuOpen] = useState(false);
    const [isBlogMenuOpen, setIsBlogMenuOpen] = useState(false);


    const handleMobileMenuClose = () => {
        setIsMenuOpen(false);
    }

    const [menuStyles, setMenuStyles] = useState({
        isHomeMenu: {
            opacity: 0,
            transition: 'opacity 0.5s ease',
            display: 'none',
        },
        isMultiPageMenu: {
            opacity: 0,
            transition: 'opacity 0.5s ease',
            display: 'none',
        },
        isOnePageMenu: {
            opacity: 0,
            transition: 'opacity 0.5s ease',
            display: 'none',
        },
        isPagesMenu: {
            opacity: 0,
            transition: 'opacity 0.5s ease',
            display: 'none',
        },
        isProjectMenu: {
            opacity: 0,
            transition: 'opacity 0.5s ease',
            display: 'none',
        },
    });

    // Home
    useEffect(() => {
        if (isHomeMenuOpen) {
            setMenuStyles((prevStyles) => ({
                ...prevStyles,
                isHomeMenu: {
                    ...prevStyles.isHomeMenu,
                    display: 'block',
                },
            }));
            setTimeout(() => {
                setMenuStyles((prevStyles) => ({
                    ...prevStyles,
                    isHomeMenu: {
                        ...prevStyles.isHomeMenu,
                        opacity: 1,
                    },
                }));
            }, 100);
        } else {
            setMenuStyles((prevStyles) => ({
                ...prevStyles,
                isHomeMenu: {
                    ...prevStyles.isHomeMenu,
                    opacity: 0,
                },
            }));
            setTimeout(() => {
                setMenuStyles((prevStyles) => ({
                    ...prevStyles,
                    isHomeMenu: {
                        ...prevStyles.isHomeMenu,
                        display: 'none',
                    },
                }));
            }, 500);
        }
    }, [isHomeMenuOpen]);
    // MultiPage
    useEffect(() => {
        if (isMultiPageMenuOpen) {
            setMenuStyles((prevStyles) => ({
                ...prevStyles,
                isMultiPageMenu: {
                    ...prevStyles.isMultiPageMenu,
                    display: 'block',
                },
            }));
            setTimeout(() => {
                setMenuStyles((prevStyles) => ({
                    ...prevStyles,
                    isMultiPageMenu: {
                        ...prevStyles.isMultiPageMenu,
                        opacity: 1,
                    },
                }));
            }, 100);
        } else {
            setMenuStyles((prevStyles) => ({
                ...prevStyles,
                isMultiPageMenu: {
                    ...prevStyles.isMultiPageMenu,
                    opacity: 0,
                },
            }));
            setTimeout(() => {
                setMenuStyles((prevStyles) => ({
                    ...prevStyles,
                    isMultiPageMenu: {
                        ...prevStyles.isMultiPageMenu,
                        display: 'none',
                    },
                }));
            }, 300);
        }
    }, [isMultiPageMenuOpen]);
    // OnePage
    useEffect(() => {
        if (isOnePageMenuOpen) {
            setMenuStyles((prevStyles) => ({
                ...prevStyles,
                isOnePageMenu: {
                    ...prevStyles.isOnePageMenu,
                    display: 'block',
                },
            }));
            setTimeout(() => {
                setMenuStyles((prevStyles) => ({
                    ...prevStyles,
                    isOnePageMenu: {
                        ...prevStyles.isOnePageMenu,
                        opacity: 1,
                    },
                }));
            }, 100);
        } else {
            setMenuStyles((prevStyles) => ({
                ...prevStyles,
                isOnePageMenu: {
                    ...prevStyles.isOnePageMenu,
                    opacity: 0,
                },
            }));
            setTimeout(() => {
                setMenuStyles((prevStyles) => ({
                    ...prevStyles,
                    isOnePageMenu: {
                        ...prevStyles.isOnePageMenu,
                        display: 'none',
                    },
                }));
            }, 300);
        }
    }, [isOnePageMenuOpen]);
    // PagesPage
    useEffect(() => {
        if (isPagesMenuOpen) {
            setMenuStyles((prevStyles) => ({
                ...prevStyles,
                isPagesMenu: {
                    ...prevStyles.isPagesMenu,
                    display: 'block',
                },
            }));
            setTimeout(() => {
                setMenuStyles((prevStyles) => ({
                    ...prevStyles,
                    isPagesMenu: {
                        ...prevStyles.isPagesMenu,
                        opacity: 1,
                    },
                }));
            }, 100);
        } else {
            setMenuStyles((prevStyles) => ({
                ...prevStyles,
                isPagesMenu: {
                    ...prevStyles.isPagesMenu,
                    opacity: 0,
                },
            }));
            setTimeout(() => {
                setMenuStyles((prevStyles) => ({
                    ...prevStyles,
                    isPagesMenu: {
                        ...prevStyles.isPagesMenu,
                        display: 'none',
                    },
                }));
            }, 300);
        }
    }, [isPagesMenuOpen]);
    // ProjectPage
    useEffect(() => {
        if (isProjectMenuOpen) {
            setMenuStyles((prevStyles) => ({
                ...prevStyles,
                isProjectMenu: {
                    ...prevStyles.isProjectMenu,
                    display: 'block',
                },
            }));
            setTimeout(() => {
                setMenuStyles((prevStyles) => ({
                    ...prevStyles,
                    isProjectMenu: {
                        ...prevStyles.isProjectMenu,
                        opacity: 1,
                    },
                }));
            }, 100);
        } else {
            setMenuStyles((prevStyles) => ({
                ...prevStyles,
                isProjectMenu: {
                    ...prevStyles.isProjectMenu,
                    opacity: 0,
                },
            }));
            setTimeout(() => {
                setMenuStyles((prevStyles) => ({
                    ...prevStyles,
                    isProjectMenu: {
                        ...prevStyles.isProjectMenu,
                        display: 'none',
                    },
                }));
            }, 300);
        }
    }, [isProjectMenuOpen]);
    // Service
    useEffect(() => {
        if (isServiceMenuOpen) {
            setMenuStyles((prevStyles) => ({
                ...prevStyles,
                isServiceMenu: {
                    ...prevStyles.isServiceMenu,
                    display: 'block',
                },
            }));
            setTimeout(() => {
                setMenuStyles((prevStyles) => ({
                    ...prevStyles,
                    isServiceMenu: {
                        ...prevStyles.isServiceMenu,
                        opacity: 1,
                    },
                }));
            }, 100);
        } else {
            setMenuStyles((prevStyles) => ({
                ...prevStyles,
                isServiceMenu: {
                    ...prevStyles.isServiceMenu,
                    opacity: 0,
                },
            }));
            setTimeout(() => {
                setMenuStyles((prevStyles) => ({
                    ...prevStyles,
                    isServiceMenu: {
                        ...prevStyles.isServiceMenu,
                        display: 'none',
                    },
                }));
            }, 300);
        }
    }, [isServiceMenuOpen]);
    // ShopPage
    useEffect(() => {
        if (isShopMenuOpen) {
            setMenuStyles((prevStyles) => ({
                ...prevStyles,
                isShopMenu: {
                    ...prevStyles.isShopMenu,
                    display: 'block',
                },
            }));
            setTimeout(() => {
                setMenuStyles((prevStyles) => ({
                    ...prevStyles,
                    isShopMenu: {
                        ...prevStyles.isShopMenu,
                        opacity: 1,
                    },
                }));
            }, 100);
        } else {
            setMenuStyles((prevStyles) => ({
                ...prevStyles,
                isShopMenu: {
                    ...prevStyles.isShopMenu,
                    opacity: 0,
                },
            }));
            setTimeout(() => {
                setMenuStyles((prevStyles) => ({
                    ...prevStyles,
                    isShopMenu: {
                        ...prevStyles.isShopMenu,
                        display: 'none',
                    },
                }));
            }, 300);
        }
    }, [isShopMenuOpen]);
    // BlogPage
    useEffect(() => {
        if (isBlogMenuOpen) {
            setMenuStyles((prevStyles) => ({
                ...prevStyles,
                isBlogMenu: {
                    ...prevStyles.isBlogMenu,
                    display: 'block',
                },
            }));
            setTimeout(() => {
                setMenuStyles((prevStyles) => ({
                    ...prevStyles,
                    isBlogMenu: {
                        ...prevStyles.isBlogMenu,
                        opacity: 1,
                    },
                }));
            }, 100);
        } else {
            setMenuStyles((prevStyles) => ({
                ...prevStyles,
                isBlogMenu: {
                    ...prevStyles.isBlogMenu,
                    opacity: 0,
                },
            }));
            setTimeout(() => {
                setMenuStyles((prevStyles) => ({
                    ...prevStyles,
                    isBlogMenu: {
                        ...prevStyles.isBlogMenu,
                        display: 'none',
                    },
                }));
            }, 300);
        }
    }, [isBlogMenuOpen]);
    return (
        <div className={`mobile-menu-wrapper ${isMenuOpen ? 'body-visible' : ''}`}>
            <div className="mobile-menu-area">
                <div className="mobile-logo">
                    <Link href="/" onClick={handleMobileMenuClose}>
                        <img src="/main-assets/img/logohitam.png" alt="Halo Bangun" style={{ height: '38px', width: 'auto' }} />
                    </Link>
                    <button onClick={handleMobileMenuClose} className="menu-toggle" aria-label="Tutup Menu">
                        <i className="ri-close-line"></i>
                    </button>
                </div>
                <div className="mobile-menu">
                    <ul>
                        <li><Link href="/" onClick={handleMobileMenuClose}>Beranda</Link></li>
                        <li><Link href="/about" onClick={handleMobileMenuClose}>Tentang Kami</Link></li>
                        <li className={`menu-item-has-children submenu-item-has-children ${isServiceMenuOpen ? 'active-class' : ''}`}>
                            <Link onClick={(e) => { e.preventDefault(); setIsServiceMenuOpen(!isServiceMenuOpen); }} href="#">Layanan <span className="mean-expand-class"></span></Link>
                            <ul className={`sub-menu submenu-class ${isServiceMenuOpen ? 'menu-open' : ''}`} style={menuStyles.isServiceMenu}>
                                <li><Link href="/layanan/desain-arsitektur" onClick={handleMobileMenuClose}>Desain Arsitektur</Link></li>
                                <li><Link href="/layanan/konstruksi" onClick={handleMobileMenuClose}>Konstruksi</Link></li>
                                <li><Link href="/layanan/renovasi" onClick={handleMobileMenuClose}>Renovasi</Link></li>
                                <li><Link href="/layanan/pengurusan-izin-pbg" onClick={handleMobileMenuClose}>Pengurusan Izin PBG</Link></li>
                            </ul>
                        </li>
                        <li><Link href="/portfolio" onClick={handleMobileMenuClose}>Portofolio</Link></li>
                        <li><Link href="/articles" onClick={handleMobileMenuClose}>Artikel Konstruksi</Link></li>
                        {showContact && (
                            <li><Link href="/#contact-sec" onClick={handleMobileMenuClose}>Kontak</Link></li>
                        )}
                        <li><Link href="/login" onClick={handleMobileMenuClose} style={{ color: '#f97316', fontWeight: 700 }}><i className="ri-user-shared-line me-1"></i>Portal Klien / Login</Link></li>
                    </ul>
                    {Array.isArray(socialItems) && socialItems.length > 0 && (
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', padding: '16px 20px 0' }}>
                            {socialItems.map((item) => (
                                <a
                                    key={item.id}
                                    href={item.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={item.label}
                                    style={{
                                        width: '36px',
                                        height: '36px',
                                        borderRadius: '8px',
                                        background: '#f1f5f9',
                                        color: '#15161c',
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        fontSize: '17px',
                                        textDecoration: 'none',
                                    }}
                                >
                                    <i className={item.iconClass}></i>
                                </a>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default MultiPageMobileMenu;