import React from 'react';
import { notFound } from 'next/navigation';
import HeaderOne from '@/sections/Common/Header/HeaderOne';
import FooterTwo from '@/sections/Common/Footer/FooterTwo';
import Scroll from '@/sections/Common/Scroll';
import FloatingWhatsApp from '@/components/public/FloatingWhatsApp';
import ServiceDetailView from '@/components/public/ServiceDetailView';
import { getCachedLandingContent } from '@/lib/publicQueries';
import { getServiceBySlug, SERVICE_MENU_ITEMS } from '@/lib/servicesData';

export const revalidate = 60;

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return SERVICE_MENU_ITEMS.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return { title: 'Layanan Tidak Ditemukan - Halo Bangun' };
  }

  return {
    title: `${service.title} - Layanan Halo Bangun`,
    description: service.shortDescription,
  };
}

export default async function ServiceDetailRoute({ params }: Props) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const content = await getCachedLandingContent();

  return (
    <div style={{ overflow: 'hidden' }}>
      <HeaderOne socialsData={content?.socials} />
      <ServiceDetailView service={service} phoneNumber={content?.footer?.phone} />
      <FooterTwo data={content?.footer} socialsData={content?.socials} />
      <Scroll />
      <FloatingWhatsApp phoneNumber={content?.footer?.phone} />
    </div>
  );
}
