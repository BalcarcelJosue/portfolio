import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import FeaturedProjects from "@/components/FeaturedProjects";
import BuildLog from "@/components/BuildLog";
import Experience from "@/components/Experience";
import About from "@/components/About";
import Footer from "@/components/Footer";
import { profile } from "@/lib/content";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  alternateName: "Josue Balcarcel",
  url: "https://josuebalcarcel.com",
  jobTitle: "Mechanical Engineering student",
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Case Western Reserve University",
  },
  sameAs: [profile.linkedin],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Nav />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <FeaturedProjects />
        <BuildLog />
        <Experience />
        <About />
      </main>
      <Footer />
    </>
  );
}
