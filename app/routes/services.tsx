import type { Route } from "./+types/services";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Services - Freelance Developer Portfolio" },
    {
      name: "description",
      content: "Comprehensive solutions for your digital needs",
    },
  ];
}

export default function Services() {
  const services = [
    {
      icon: "🌐",
      title: "Web Development",
      description:
        "Custom web applications built with modern frameworks. Responsive, fast, and optimized for all devices.",
    },
    {
      icon: "📱",
      title: "Mobile Development",
      description:
        "Native and cross-platform mobile applications for iOS and Android. User-friendly interfaces with smooth performance.",
    },
    {
      icon: "🎨",
      title: "UI/UX Design",
      description:
        "Beautiful, intuitive user interfaces designed with user experience in mind. From wireframes to pixel-perfect implementations.",
    },
    {
      icon: "⚡",
      title: "Performance Optimization",
      description:
        "Speed up your existing applications with code optimization, caching strategies, and performance best practices.",
    },
    {
      icon: "🔧",
      title: "API Development",
      description:
        "RESTful and GraphQL APIs built with scalability and security in mind. Clean architecture and comprehensive documentation.",
    },
    {
      icon: "🔄",
      title: "Maintenance & Support",
      description:
        "Ongoing maintenance, bug fixes, and feature updates. Keep your applications running smoothly and up-to-date.",
    },
  ];

  return (
    <div className="m-0 p-0 box-border font-sans leading-relaxed text-gray-800 bg-gradient-to-br from-[#667eea] to-[#764ba2] min-h-screen flex flex-col transition-all duration-300">
      <Header />
      <main className="flex-1">
        <section className="py-16 text-center text-white">
          <div className="max-w-[1200px] mx-auto px-5">
            <h1 className="text-5xl md:text-6xl mb-4 fade-in-up">
              Services I Provide
            </h1>
            <p className="text-xl md:text-2xl mb-8 opacity-90 fade-in-up-delay">
              Comprehensive solutions for your digital needs
            </p>
          </div>
        </section>

        <section id="services" className="py-16 text-white">
          <div className="max-w-[1200px] mx-auto px-5">
            <h2 className="text-4xl text-center mb-12">Services I Provide</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, index) => (
                <div
                  key={index}
                  className="bg-white/10 backdrop-blur-[10px] p-8 rounded-[15px] border border-white/20 transition-all duration-300 shadow-[0_5px_15px_rgba(0,0,0,0.1)] hover:-translate-y-2.5 hover:shadow-[0_15px_35px_rgba(0,0,0,0.2)]"
                >
                  <div className="text-5xl mb-4">{service.icon}</div>
                  <h3 className="text-2xl mb-4">{service.title}</h3>
                  <p className="text-base leading-relaxed opacity-90">
                    {service.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

