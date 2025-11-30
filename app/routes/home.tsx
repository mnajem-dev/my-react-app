import type { Route } from "./+types/home";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { Link } from "react-router";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Freelance Developer Portfolio" },
    {
      name: "description",
      content: "Building modern, scalable solutions for your business",
    },
  ];
}

export default function Home() {
  return (
    <div className="m-0 p-0 box-border font-sans leading-relaxed text-gray-800 bg-gradient-to-br from-[#667eea] to-[#764ba2] min-h-screen flex flex-col transition-all duration-300">
      <Header />
      <main className="flex-1">
        <section className="py-16 text-center text-white">
          <div className="max-w-[1200px] mx-auto px-5">
            <h1 className="text-5xl md:text-6xl mb-4 fade-in-up">
              Freelance Developer
            </h1>
            <p className="text-xl md:text-2xl mb-8 opacity-90 fade-in-up-delay">
              Building modern, scalable solutions for your business
            </p>
            <div className="mt-12 flex gap-6 justify-center flex-wrap">
              <Link
                to="/about"
                className="px-8 py-4 bg-white/20 text-white no-underline rounded-[10px] backdrop-blur-[10px] border border-white/30 transition-all duration-300 hover:-translate-y-1 hover:bg-white/30"
              >
                Learn About Me
              </Link>
              <Link
                to="/services"
                className="px-8 py-4 bg-white/20 text-white no-underline rounded-[10px] backdrop-blur-[10px] border border-white/30 transition-all duration-300 hover:-translate-y-1 hover:bg-white/30"
              >
                View Services
              </Link>
              <Link
                to="/contact"
                className="px-8 py-4 bg-white/20 text-white no-underline rounded-[10px] backdrop-blur-[10px] border border-white/30 transition-all duration-300 hover:-translate-y-1 hover:bg-white/30"
              >
                Get In Touch
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
