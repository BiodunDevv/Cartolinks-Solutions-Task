"use client";

import Footer from "@/components/Home/Footer";
import Header from "@/components/Home/Header";
import { HeroBottom } from "@/components/Home/HeroBottom";
import HeroTop from "@/components/Home/HeroTop";

export default function Home() {
  return (
    <>
      <Header />
      <HeroTop />
      <HeroBottom />
      <Footer />
    </>
  );
}
