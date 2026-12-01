import React from 'react';
import HeaderOne from '@/sections/Common/Header/HeaderOne';
import BreadcumbSeven from '@/sections/Project/BreadcumbSeven';
import Project from '@/sections/Project/Project';
import FooterTwo from '@/sections/Common/Footer/FooterTwo';
import Scroll from '@/sections/Common/Scroll';
import FloatingWhatsApp from '@/components/public/FloatingWhatsApp';
import { getCachedLandingContent, getCachedPortfolios } from '@/lib/publicQueries';

export const revalidate = 60;

export const metadata = {
  title: 'Portofolio Proyek - Halo Bangun || Jasa Arsitektur & Konstruksi',
  description: 'Galeri portofolio proyek pembangunan rumah tinggal, renovasi cafe, desain arsitektur villa, dan fasilitas umum oleh Halo Bangun.',
};

export default async function PortfolioPage() {
  const [content, portfolios] = await Promise.all([
    getCachedLandingContent(),
    getCachedPortfolios(),
  ]);

  return (
    <>
      <HeaderOne socialsData={content.socials} />
      <BreadcumbSeven title="Portofolio Proyek" pageName="PORTOFOLIO" />
      <Project items={portfolios} whatsappNumber={content.footer?.phone} />
      <FooterTwo data={content.footer} socialsData={content.socials} />
      <Scroll />
      <FloatingWhatsApp phoneNumber={content.footer?.phone} />
    </>
  );
}
