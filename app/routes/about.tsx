import type { Route } from "./+types/about";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "About Me - Freelance Developer Portfolio" },
    {
      name: "description",
      content: "Get to know more about my background and expertise",
    },
  ];
}

export default function About() {
  return (
    <div className="m-0 p-0 box-border font-sans leading-relaxed text-gray-800 bg-gradient-to-br from-[#667eea] to-[#764ba2] min-h-screen flex flex-col transition-all duration-300">
      <Header />
      <main className="flex-1">
        <section className="py-16 text-center text-white">
          <div className="max-w-[1200px] mx-auto px-5">
            <h1 className="text-5xl md:text-6xl mb-4 fade-in-up">About Me</h1>
            <p className="text-xl md:text-2xl mb-8 opacity-90 fade-in-up-delay">
              Get to know more about my background and expertise
            </p>
          </div>
        </section>

        <section
          id="bio"
          className="bg-white py-16 my-8 rounded-[20px] shadow-[0_10px_30px_rgba(0,0,0,0.1)] transition-all duration-300"
        >
          <div className="max-w-[1200px] mx-auto px-5">
            <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-12 items-center">
              <div className="text-center">
                <div className="w-[250px] h-[250px] rounded-full bg-gradient-to-br from-[#667eea] to-[#764ba2] mx-auto flex items-center justify-center text-6xl text-white shadow-[0_10px_30px_rgba(0,0,0,0.2)]">
                  👨‍💻
                </div>
              </div>
              <div>
                <h2 className="text-4xl mb-6 text-[#667eea] transition-colors duration-300">
                  About Me
                </h2>
                <p className="text-lg mb-4 text-gray-600 leading-relaxed transition-colors duration-300">
                  I'm a passionate freelance developer with expertise in creating
                  modern, responsive web applications and digital solutions. With
                  years of experience in the industry, I specialize in turning
                  complex ideas into elegant, user-friendly applications.
                </p>
                <p className="text-lg mb-4 text-gray-600 leading-relaxed transition-colors duration-300">
                  My approach combines technical excellence with creative
                  problem-solving, ensuring that every project not only meets but
                  exceeds client expectations. I'm committed to delivering
                  high-quality code, on-time delivery, and exceptional
                  communication throughout the development process.
                </p>
                <p className="text-lg mb-4 text-gray-600 leading-relaxed transition-colors duration-300">
                  Whether you need a complete web application, a mobile-responsive
                  website, or custom software solutions, I'm here to help bring
                  your vision to life.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

