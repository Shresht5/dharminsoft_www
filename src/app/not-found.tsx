import Section from "@/components/container/Section";
import TopInfo from "@/components/section/TopInfo";
import Footer from "@/components/section/Footer";
import SubFooter from "@/components/section/SubFooter";
import NavBar from "@/components/section/NavBar";
import Marquee from "@/components/section/Marquee";
import Stats from "@/components/section/home/Stats";
import Main from "@/components/section/home/MainHome";
import ContactS from "@/components/section/home/ContactS";
import Process from "@/components/section/home/Process";
import Products from "@/components/section/home/Products";
import Link from "next/link";

export default function NotFound() {
  return (
    <div>
      {/* header */}
      <Section colour="--colour-front">
        {" "}
        {/*reuseable container*/}
        <TopInfo /> {/* //top info email,phone,socialmedia */}
      </Section>

      <Section colour="--colour-back">
        <NavBar />
      </Section>

      <Section colour="--colour-back">
        <main className="min-h-screen flex flex-col items-center justify-center px-4 text-center bg-[var(--colour-back)]">
          <h1 className="text-8xl font-bold text-[var(--colour-front)]">404</h1>

          <h2 className="text-2xl font-semibold mt-4 text-[var(--colour-front)]">
            Page Not Found
          </h2>

          <p className="mt-3 text-gray-500 max-w-md">
            Sorry, the page you are looking for doesn't exist or has been moved.
          </p>

          <Link
            href="/"
            className="mt-8 px-6 py-3 rounded-lg bg-[var(--colour-front)] text-[var(--colour-back)] font-medium hover:opacity-80 transition"
          >
            Back to Home
          </Link>
        </main>
      </Section>

      <Section colour="--colour-back">
        <ContactS />
      </Section>

      {/* footer */}
      <Section colour="--colour-gray" className="text-[var(--colour-back)]">
        <Footer />
      </Section>

      <Section colour="--colour-back">
        <SubFooter />
      </Section>
    </div>
  );
}
