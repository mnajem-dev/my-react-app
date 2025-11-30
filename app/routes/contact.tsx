import type { Route } from "./+types/contact";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Contact - Freelance Developer Portfolio" },
    {
      name: "description",
      content: "Ready to start your project? Let's work together!",
    },
  ];
}

export default function Contact() {
  const socialLinks = [
    {
      icon: "📧",
      label: "Email",
      href: "mailto:your.email@example.com",
      target: undefined,
    },
    {
      icon: "💼",
      label: "LinkedIn",
      href: "https://linkedin.com/in/yourprofile",
      target: "_blank",
    },
    {
      icon: "💻",
      label: "GitHub",
      href: "https://github.com/yourusername",
      target: "_blank",
    },
    {
      icon: "🐦",
      label: "Twitter",
      href: "https://twitter.com/yourhandle",
      target: "_blank",
    },
  ];

  return (
    <div className="m-0 p-0 box-border font-sans leading-relaxed text-gray-800 bg-gradient-to-br from-[#667eea] to-[#764ba2] min-h-screen flex flex-col transition-all duration-300">
      <Header />
      <main className="flex-1">
        <section className="py-16 text-center text-white">
          <div className="max-w-[1200px] mx-auto px-5">
            <h1 className="text-5xl md:text-6xl mb-4 fade-in-up">
              Get In Touch
            </h1>
            <p className="text-xl md:text-2xl mb-8 opacity-90 fade-in-up-delay">
              Ready to start your project? Let's work together!
            </p>
          </div>
        </section>

        <section id="contact" className="py-16 text-white">
          <div className="max-w-[1200px] mx-auto px-5">
            <div className="max-w-[800px] mx-auto text-center">
              <h2 className="text-4xl mb-12 text-white">Contact Me</h2>
              <p className="text-xl mb-12 text-white opacity-90">
                I'm always open to discussing new projects, creative ideas, or
                opportunities to be part of your vision.
              </p>
              <div className="flex justify-center gap-8 flex-wrap mt-8">
                {socialLinks.map((link, index) => (
                  <a
                    key={index}
                    href={link.href}
                    target={link.target}
                    rel={link.target === "_blank" ? "noopener noreferrer" : undefined}
                    className="px-8 py-4 bg-white/10 text-white no-underline rounded-[10px] backdrop-blur-[10px] border border-white/20 transition-all duration-300 hover:-translate-y-1 hover:bg-white/20"
                  >
                    {link.icon} {link.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

