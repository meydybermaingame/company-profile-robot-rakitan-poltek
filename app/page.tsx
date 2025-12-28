"use client";
import { Link } from "@nextui-org/link";
import { button as buttonStyles } from "@nextui-org/theme";
import { siteConfig } from "@/config/site";
import { title, subtitle } from "@/components/primitives";
import { motion, useScroll, useTransform } from "framer-motion";
import { Card, CardBody, CardHeader } from "@nextui-org/card";
import { Button } from "@nextui-org/button";
import { Image } from "@nextui-org/image";
import { TypeAnimation } from 'react-type-animation';
import { Trusted } from "@/components/trusted";
import GridMotion from "@/components/GridMotion";
import { WavingRobot } from "@/components/WavingRobot";
import { useState, useEffect } from "react";
import NextLink from "next/link";
import { getBackgroundItems } from "@/lib/imageManager";

export default function Home() {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, -100]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 50 }
    }
  };

  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number }>>([]);
  const [backgroundItems, setBackgroundItems] = useState<any[]>([]);

  // Load background items from localStorage
  useEffect(() => {
    const items = getBackgroundItems();
    // Convert to format expected by GridMotion
    const formattedItems = items.map((item, index) => {
      if (item.type === 'image') {
        return item.content;
      } else if (item.type === 'jsx') {
        return <div key={`jsx-item-${index}`}>{item.content}</div>;
      } else {
        return item.content;
      }
    });
    setBackgroundItems(formattedItems);
  }, []);

  const scrollToSection = (sectionId: string, withParticles = false) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });

      if (withParticles) {
        // Create particle burst effect
        const newParticles = Array.from({ length: 12 }, (_, i) => ({
          id: Date.now() + i,
          x: Math.random() * 100 - 50,
          y: Math.random() * 100 - 50
        }));
        setParticles(newParticles);

        // Remove particles after animation
        setTimeout(() => setParticles([]), 1000);
      }
    }
  };

  return (
    <section className="relative flex flex-col items-center gap-16 py-8 md:py-20 overflow-hidden bg-transparent text-white">

      {/* GridMotion Background */}
      <div className="fixed inset-0 z-0 w-full h-full overflow-hidden pointer-events-none">
        <GridMotion items={backgroundItems.length > 0 ? backgroundItems : ['Loading...']} />
      </div>

      <div className="relative z-10 w-full flex flex-col items-center gap-16">
        {/* Hero Section */}
        <div className="w-full px-8 max-w-7xl mx-auto">
          <Card className="w-full bg-transparent shadow-none border-none rounded-[2.5rem] p-6 md:p-12 overflow-visible">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8 md:gap-12">
              <div className="flex-1 text-left space-y-8">
                <div className="inline-block px-4 py-2 rounded-full bg-blue-500/10 text-blue-400 font-medium text-sm mb-4 border border-blue-500/20">
                  👋 Welcome to Robot Rakitan
                </div>
                <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-tight text-white">
                  We Build <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                    <TypeAnimation
                      sequence={[
                        'Future',
                        2000,
                        'Innovation',
                        2000,
                        'Technology',
                        2000,
                      ]}
                      wrapper="span"
                      speed={50}
                      repeat={Infinity}
                    />
                  </span>
                </h1>
                <p className="text-base sm:text-lg md:text-xl text-gray-300 max-w-xl leading-relaxed">
                  Jasa Pembuatan Robot, IoT, dan Aplikasi - Cepat, Murah, dan Hasil Maksimal.
                  Solusi terbaik untuk bisnis modern Anda.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 items-stretch sm:items-center">
                  {/* Particle effects container */}
                  {particles.map((particle) => (
                    <motion.div
                      key={particle.id}
                      className="absolute w-2 h-2 bg-blue-400 rounded-full pointer-events-none"
                      initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
                      animate={{
                        x: particle.x,
                        y: particle.y,
                        scale: 0,
                        opacity: 0
                      }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                    />
                  ))}

                  <NextLink href="/get-started">
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Button
                        size="lg"
                        color="primary"
                        className="font-semibold px-6 sm:px-8 shadow-lg shadow-blue-500/30 relative overflow-hidden group w-full sm:w-auto"
                      >
                        <motion.span
                          className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        />
                        <span className="relative z-10">Hubungi Kami</span>
                      </Button>
                    </motion.div>
                  </NextLink>

                  <NextLink href="/learn-more">
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Button
                        size="lg"
                        variant="bordered"
                        className="font-semibold px-6 sm:px-8 text-white border-white/30 hover:bg-white/10 relative overflow-hidden group w-full sm:w-auto"
                      >
                        <motion.div
                          className="absolute inset-0 bg-white/20"
                          initial={{ scale: 0, opacity: 0 }}
                          whileHover={{ scale: 2, opacity: 0 }}
                          transition={{ duration: 0.6 }}
                          style={{ borderRadius: '50%' }}
                        />
                        <span className="relative z-10">Learn More</span>
                      </Button>
                    </motion.div>
                  </NextLink>
                </div>
              </div>

              <div className="flex-1 relative w-full max-w-xl h-[400px] flex items-center justify-center md:justify-end">
                <WavingRobot />
              </div>
            </div>
          </Card>
        </div>

        {/* Services Section */}
        <div id="services" className="w-full px-8 md:px-16 py-20">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">Our Services</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Comprehensive robotics solutions tailored to your needs
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-8">
            {services.map((service, index) => (
              <div key={index} className="w-full md:w-[30%] min-w-[300px]">
                <ServiceCard {...service} index={index} />
              </div>
            ))}
          </div>
        </div>

        {/* Why Choose Us / Features */}
        <div className="w-full bg-black/20 backdrop-blur-sm py-24 border-y border-white/5">
          <div className="w-full px-8 md:px-16">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
              <FeatureItem
                icon="⚡"
                title="Pengerjaan Cepat"
                desc="Kami menghargai waktu Anda. Proyek diselesaikan tepat waktu dengan manajemen yang efisien."
              />
              <FeatureItem
                icon="💎"
                title="Kualitas Premium"
                desc="Standar kode tinggi, desain modern, dan performa maksimal untuk setiap produk."
              />
              <FeatureItem
                icon="🤝"
                title="Support Terbaik"
                desc="Konsultasi gratis dan dukungan teknis penuh bahkan setelah proyek selesai."
              />
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="w-full px-4 sm:px-8 md:px-16 py-12 sm:py-16 md:py-20 text-center" id="contact">
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="relative p-8 sm:p-10 md:p-12 rounded-[2rem] sm:rounded-[2.5rem] bg-gradient-to-r from-blue-600 to-blue-800 overflow-hidden shadow-2xl shadow-blue-900/50"
          >
            <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-white/10 rounded-full blur-3xl" />

            <div className="relative z-10 text-white">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6">Siap Mewujudkan Ide Anda?</h2>
              <p className="text-blue-100 mb-6 sm:mb-8 md:mb-10 text-base sm:text-lg md:text-xl max-w-2xl mx-auto">
                Jangan ragu untuk berdiskusi. Kami siap membantu dari nol hingga sukses.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-6">
                <Button
                  as={Link}
                  href={siteConfig.links.whatsapp1}
                  className="bg-white text-blue-600 font-bold shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all text-base sm:text-lg px-6 sm:px-8 py-4 sm:py-6 rounded-full w-full sm:w-auto"
                >
                  Chat WhatsApp 1
                </Button>
                <Button
                  as={Link}
                  href={siteConfig.links.whatsapp2}
                  className="bg-blue-700 text-white border border-blue-400 font-bold shadow-xl hover:bg-blue-800 transition-all text-base sm:text-lg px-6 sm:px-8 py-4 sm:py-6 rounded-full w-full sm:w-auto"
                >
                  Chat WhatsApp 2
                </Button>
              </div>
            </div>
          </motion.div>
        </div>


        {/* Trusted By Section */}
        <Trusted />
      </div>
    </section>
  );
}

const ServiceCard = ({ title, description, icon, index }: { title: string, description: string, icon: string, index: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.1 }}
    whileHover={{ y: -10 }}
  >
    <Card className="h-full border border-white/10 bg-white/5 backdrop-blur-md shadow-lg hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-300 group rounded-[2rem]">
      <CardHeader className="flex flex-col items-center gap-4 p-8 text-center">
        <div className="w-16 h-16 rounded-2xl bg-blue-500/20 text-blue-400 flex items-center justify-center text-3xl group-hover:bg-blue-500 group-hover:text-white transition-colors duration-300">
          {icon}
        </div>
        <p className="text-2xl font-bold text-white group-hover:text-blue-400 transition-colors">{title}</p>
      </CardHeader>
      <CardBody className="px-8 pb-8 pt-0 text-center">
        <p className="text-gray-400 leading-relaxed text-lg">
          {description}
        </p>
      </CardBody>
    </Card>
  </motion.div>
);

const FeatureItem = ({ icon, title, desc }: { icon: string, title: string, desc: string }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.9 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    whileHover={{ y: -5 }}
    className="h-full"
  >
    <Card className="h-full bg-white/5 border border-white/10 backdrop-blur-md p-8 rounded-[2.5rem] hover:bg-white/10 transition-all">
      <div className="flex flex-col items-center text-center h-full">
        <div className="text-5xl mb-6">{icon}</div>
        <h3 className="text-2xl font-bold text-white mb-3">{title}</h3>
        <p className="text-gray-400 leading-relaxed">{desc}</p>
      </div>
    </Card>
  </motion.div>
);

const services = [
  {
    icon: "📱",
    title: "Aplikasi Android",
    description: "Aplikasi mobile native/hybrid performa tinggi dengan UI/UX modern yang memukau."
  },
  {
    icon: "🌐",
    title: "Web Development",
    description: "Website responsif dan sistem informasi kompleks menggunakan teknologi terkini."
  },
  {
    icon: "📡",
    title: "IoT & WSN",
    description: "Solusi Internet of Things cerdas untuk monitoring dan otomatisasi sistem."
  },
  {
    icon: "⚙️",
    title: "Custom Project",
    description: "Realisasikan ide unik Anda dalam bentuk hardware maupun software."
  },
  {
    icon: "💻",
    title: "Service & Hardware",
    description: "Perawatan dan perbaikan laptop/PC dengan penanganan profesional."
  },
];
