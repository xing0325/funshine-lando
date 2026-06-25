import { Intro } from "@/components/Intro";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { Statement } from "@/components/Statement";
import { Tutor } from "@/components/Tutor";
import { Cases } from "@/components/Cases";
import { About } from "@/components/About";
import { Special } from "@/components/Special";
import { Team } from "@/components/Team";
import { Service } from "@/components/Service";
import { Strategy } from "@/components/Strategy";
import { Product } from "@/components/Product";
import { Faq } from "@/components/Faq";
import { Contact } from "@/components/Contact";
import { CustomerService } from "@/components/CustomerService";

export default function Home() {
  return (
    <>
      <Intro />
      <Nav />
      <main className="relative">
        <Hero />
        <Marquee />
        <Statement />
        <Tutor />
        <Cases />
        <About />
        <Special />
        <Team />
        <Service />
        <Strategy />
        <Product />
        <Faq />
        <Contact />
      </main>
      <CustomerService />
    </>
  );
}
