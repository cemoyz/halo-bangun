import HeaderOne from "~/sections/Common/Header/HeaderOne";
import Hero from "~/sections/Home-1/Hero";
import About from "~/sections/Home-1/About";
import Service from "~/sections/Home-1/Service";
import Cta from "~/sections/Home-1/Cta";
import WhyChoose from "~/sections/Home-1/WhyChoose";
import Process from "~/sections/Home-1/Process";
import Portfolio from "~/sections/Home-1/Portfolio";
import CounterOne from "~/sections/Common/Counter/CounterOne";
import Testimonial from "~/sections/Home-1/Testimonial";
import Team from "~/sections/Home-1/Team";
import Client from "~/sections/Home-1/Client";
import Blog from "~/sections/Home-1/Blog";
import FooterTwo from "~/sections/Common/Footer/FooterTwo";
import Scroll from "~/sections/Common/Scroll";
import FloatingWhatsApp from "@/components/public/FloatingWhatsApp";
import {
  getCachedLandingContent,
  getCachedPortfolios,
  getCachedPublishedArticles,
} from "@/lib/publicQueries";

export const revalidate = 60;

export const metadata = {
  title: "Halo Bangun || Jasa Arsitektur, Konstruksi & Renovasi Terpercaya",
  description: "Company Profile Publik & Sistem Manajemen Proyek Terpadu Halo Bangun (D.I. Yogyakarta, Jawa Tengah, Jawa Barat).",
};

export default async function HomePage() {
  const [content, portfolios, articles] = await Promise.all([
    getCachedLandingContent(),
    getCachedPortfolios(8),
    getCachedPublishedArticles(6),
  ]);
  const isSectionEnabled = (section: string) => content[section]?.enabled !== false;
  const showServices = isSectionEnabled('services');

  return (
    <>
      <div style={{ overflow: "hidden" }}>
        <HeaderOne socialsData={content.socials} />
        {isSectionEnabled('hero') && <Hero data={content.hero} />}
        {isSectionEnabled('about') && <About data={content.about} />}
        {showServices && <Service data={content.services} />}
        {isSectionEnabled('cta') && (
          <div className={showServices ? undefined : 'hb-cta-standalone'}>
            <Cta data={content.cta} />
          </div>
        )}
        {isSectionEnabled('whyChoose') && <WhyChoose data={content.whyChoose} />}
        {isSectionEnabled('process') && <Process data={content.process} />}
        <Portfolio items={portfolios} />
        {isSectionEnabled('counters') && <CounterOne data={content.counters} />}
        {isSectionEnabled('testimonials') && <Testimonial data={content.testimonials} />}
        <Team />
        <Client />
        <Blog items={articles} />
        {isSectionEnabled('footer') && (
          <FooterTwo data={content.footer} socialsData={content.socials} />
        )}
        <Scroll />
        <FloatingWhatsApp phoneNumber={content.footer?.phone} />
      </div>
    </>
  );
}
