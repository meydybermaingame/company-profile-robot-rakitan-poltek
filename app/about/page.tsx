"use client";

import { motion } from "framer-motion";
import { Card, CardBody } from "@nextui-org/card";
import { Button } from "@nextui-org/button";
import Link from "next/link";
import GridMotion from "@/components/GridMotion";
import { useState, useEffect } from "react";

export default function AboutPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-transparent text-white">
      {/* GridMotion Background */}
      <div className="fixed inset-0 z-0 w-full h-full overflow-hidden pointer-events-none">
        <GridMotion items={[
          'About',
          'Vision',
          'Mission',
          'Team',
          'Microcontroller',
          'Innovation',
          'Technology',
          'Future',
          'AI',
          'IoT',
          'Web',
          'Mobile',
          'RFID',
          'Service & Hardware',
        ]} />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full">
        {/* Hero Section */}
        <div className="container mx-auto px-4 sm:px-6 py-12 sm:py-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12 sm:mb-16"
          >
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-block mb-4"
            >
              <span className="text-5xl sm:text-6xl md:text-7xl">🤖</span>
            </motion.div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Tentang Robot Rakitan
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Transforming Ideas into Reality through Innovation and Technology
            </p>
          </motion.div>

          {/* Stats Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-12 sm:mb-16">
            <StatsCard icon="🚀" value="100+" label="Projects Completed" delay={0.3} />
            <StatsCard icon="😊" value="50+" label="Happy Clients" delay={0.4} />
            <StatsCard icon="⭐" value="5.0" label="Average Rating" delay={0.5} />
            <StatsCard icon="🏆" value="3+" label="Years Experience" delay={0.6} />
          </div>

          {/* Main Content */}
          <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 mb-12 sm:mb-16">
            {/* Left - Story */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7, duration: 0.6 }}
            >
              <Card className="bg-white/5 backdrop-blur-md border border-white/10 h-full rounded-[2rem]">
                <CardBody className="p-6 sm:p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center text-2xl text-blue-400">
                      ✨
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-bold text-white">Our Story</h2>
                  </div>
                  <div className="space-y-4 text-gray-300 text-sm sm:text-base leading-relaxed">
                    <p>
                      <strong className="text-blue-400">Robot Rakitan</strong> adalah penyedia jasa teknologi yang berfokus pada solusi praktis dan inovatif.
                      Kami hadir untuk membantu mahasiswa, peneliti, dan pelaku industri yang membutuhkan bantuan dalam
                      pengembangan proyek robotika, IoT, dan aplikasi.
                    </p>
                    <p>
                      Dengan tim yang berpengalaman, kami berkomitmen untuk memberikan hasil kerja yang{" "}
                      <strong className="text-green-400">CEPAT</strong>, harga yang{" "}
                      <strong className="text-green-400">MURAH</strong>, dan kualitas yang{" "}
                      <strong className="text-green-400">MAKSIMAL</strong>.
                    </p>
                    <p>
                      Kami percaya bahwa teknologi harus accessible untuk semua orang. Itulah mengapa kami menyediakan
                      solusi yang terjangkau tanpa mengorbankan kualitas.
                    </p>
                  </div>
                </CardBody>
              </Card>
            </motion.div>

            {/* Right - Vision & Mission */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="space-y-6"
            >
              {/* Vision */}
              <Card className="bg-white/5 backdrop-blur-md border border-white/10 hover:bg-white/10 transition-all rounded-[2rem]">
                <CardBody className="p-6 sm:p-8">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center text-2xl flex-shrink-0 text-blue-400">
                      👁️
                    </div>
                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold mb-3 text-white">Visi Kami</h3>
                      <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                        Menjadi mitra teknologi terpercaya yang memudahkan realisasi ide-ide inovatif menjadi produk nyata yang bermanfaat.
                      </p>
                    </div>
                  </div>
                </CardBody>
              </Card>

              {/* Mission */}
              <Card className="bg-white/5 backdrop-blur-md border border-white/10 hover:bg-white/10 transition-all rounded-[2rem]">
                <CardBody className="p-6 sm:p-8">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center text-2xl flex-shrink-0 text-purple-400">
                      🎯
                    </div>
                    <div className="w-full">
                      <h3 className="text-xl sm:text-2xl font-bold mb-4 text-white">Misi Kami</h3>
                      <ul className="space-y-3">
                        <MissionItem text="Memberikan solusi teknis yang tepat guna" />
                        <MissionItem text="Menjaga kualitas dan ketepatan waktu pengerjaan" />
                        <MissionItem text="Menyediakan layanan konsultasi yang ramah dan solutif" />
                        <MissionItem text="Terus berinovasi mengikuti perkembangan teknologi" />
                      </ul>
                    </div>
                  </div>
                </CardBody>
              </Card>
            </motion.div>
          </div>

          {/* Why Choose Us */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.6 }}
            className="mb-12 sm:mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-center mb-8 sm:mb-12 text-white">
              Mengapa Memilih Kami?
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              <FeatureCard
                icon="⚡"
                title="Fast Delivery"
                description="Pengerjaan cepat tanpa mengorbankan kualitas"
                delay={1.0}
              />
              <FeatureCard
                icon="💰"
                title="Affordable Price"
                description="Harga yang kompetitif dan ramah di kantong"
                delay={1.1}
              />
              <FeatureCard
                icon="🏅"
                title="High Quality"
                description="Hasil maksimal dengan standar profesional"
                delay={1.2}
              />
              <FeatureCard
                icon="👨‍💻"
                title="Expert Team"
                description="Tim berpengalaman di bidangnya"
                delay={1.3}
              />
              <FeatureCard
                icon="🔧"
                title="Custom Solutions"
                description="Solusi disesuaikan dengan kebutuhan Anda"
                delay={1.4}
              />
              <FeatureCard
                icon="💬"
                title="24/7 Support"
                description="Konsultasi dan support kapan saja"
                delay={1.5}
              />
            </div>
          </motion.div>

          {/* CTA Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.6, duration: 0.6 }}
            className="text-center"
          >
            <Card className="bg-gradient-to-r from-blue-600 to-blue-800 border-none rounded-[2.5rem] overflow-hidden relative">
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
              <CardBody className="p-8 sm:p-12 relative z-10">
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6 text-white">
                  Siap Memulai Proyek Anda?
                </h2>
                <p className="text-base sm:text-lg text-blue-100 mb-6 sm:mb-8 max-w-2xl mx-auto">
                  Mari wujudkan ide Anda bersama tim profesional kami
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link href="/get-started">
                    <Button
                      size="lg"
                      className="bg-white text-blue-600 font-bold hover:bg-gray-100 shadow-xl w-full sm:w-auto rounded-full"
                    >
                      Hubungi Kami Sekarang 🚀
                    </Button>
                  </Link>
                  <Link href="/">
                    <Button
                      size="lg"
                      variant="bordered"
                      className="border-white/50 text-white hover:bg-white/10 font-bold w-full sm:w-auto rounded-full"
                    >
                      Lihat Layanan Kami
                    </Button>
                  </Link>
                </div>
              </CardBody>
            </Card>
          </motion.div>
        </div>
      </div>
    </main>
  );
}

// Stats Card Component
function StatsCard({ icon, value, label, delay }: { icon: string; value: string; label: string; delay: number }) {
  const [count, setCount] = useState(0);
  const targetValue = parseInt(value) || 0;

  useEffect(() => {
    if (targetValue > 0) {
      const duration = 2000;
      const steps = 60;
      const increment = targetValue / steps;
      let current = 0;

      const timer = setInterval(() => {
        current += increment;
        if (current >= targetValue) {
          setCount(targetValue);
          clearInterval(timer);
        } else {
          setCount(Math.floor(current));
        }
      }, duration / steps);

      return () => clearInterval(timer);
    }
  }, [targetValue]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.5 }}
      whileHover={{ scale: 1.05 }}
    >
      <Card className="bg-white/5 backdrop-blur-md border border-white/10 hover:bg-white/10 transition-all rounded-2xl">
        <CardBody className="p-4 sm:p-6 text-center">
          <div className="text-3xl sm:text-4xl mb-2">{icon}</div>
          <div className="text-2xl sm:text-3xl font-bold text-white mb-1">
            {targetValue > 0 ? count : value}{value.includes('+') && count >= targetValue ? '+' : ''}
          </div>
          <div className="text-xs sm:text-sm text-gray-400">{label}</div>
        </CardBody>
      </Card>
    </motion.div>
  );
}

// Mission Item Component
function MissionItem({ text }: { text: string }) {
  return (
    <motion.li
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="flex items-start gap-3 text-gray-300 text-sm sm:text-base"
    >
      <span className="text-green-400 text-lg flex-shrink-0">✓</span>
      <span>{text}</span>
    </motion.li>
  );
}

// Feature Card Component
function FeatureCard({ icon, title, description, delay }: {
  icon: string;
  title: string;
  description: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      whileHover={{ y: -5 }}
    >
      <Card className="bg-white/5 backdrop-blur-md border border-white/10 hover:bg-white/10 transition-all h-full rounded-2xl group">
        <CardBody className="p-6">
          <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center text-2xl mb-4 group-hover:bg-blue-500/20 transition-colors">
            {icon}
          </div>
          <h3 className="text-lg sm:text-xl font-bold mb-2 text-white group-hover:text-blue-400 transition-colors">{title}</h3>
          <p className="text-gray-400 text-sm leading-relaxed">{description}</p>
        </CardBody>
      </Card>
    </motion.div>
  );
}
