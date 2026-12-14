import CargoGallery from "@/components/CargoGallery";
import { CustomerPaths, WhyBYJ, BrandStory, ShipmentJourney } from '@/components/BrandSections';
import { getBrandCopy } from '@/lib/brand-copy';
import type { Metadata } from 'next';
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import OceanRoutes from "@/components/OceanRoutes";
import RequestStepper from "@/components/RequestStepper";
import TrickyShipmentCTA from "@/components/TrickyShipmentCTA";
import BlogCards from "@/components/BlogCards";
import Footer from "@/components/Footer";

export async function generateMetadata({params}:{params:Promise<{locale:string}>}):Promise<Metadata> {
 const {locale}=await params;
 const c=getBrandCopy(locale);
 return {title:c.title,description:c.description,
  openGraph:{title:c.title,description:c.description,url:`/${locale}`,type:'website',siteName:'BYJ Logistics',images:[{url:'/logistics-hero.png',alt:'BYJ Logistics'}]},
  twitter:{card:'summary_large_image',title:c.title,description:c.description,images:['/logistics-hero.png']}};
}

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <CustomerPaths />
      <WhyBYJ />
      <BrandStory />
      <Services />
      <ShipmentJourney />
      <OceanRoutes />
      <CargoGallery />
      <RequestStepper />
      <TrickyShipmentCTA />
      <BlogCards />
      <Footer />
    </main>
  );
}
