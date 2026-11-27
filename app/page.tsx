import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Workspace from "@/components/Workspace";
import Features from "@/components/Features";
import FAQ from "@/components/FAQ";
import RelatedTools from "@/components/RelatedTools";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="min-h-screen bg-slate-50">
        <Hero />
        <Workspace />
        <Features />
        <FAQ />
        <RelatedTools />
      </main>
      <Footer />
    </>
  );
}
