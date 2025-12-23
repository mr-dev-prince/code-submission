"use client";
import { motion } from "framer-motion";
import {
  Dumbbell,
  Moon,
  Sun,
  Sparkles,
  Mail,
  Github,
  Linkedin,
  Heart,
  Zap,
  Activity,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useDarkMode } from "@/hooks/useDarkMode";
import Link from "next/link";

export default function HomePage() {
  const { isDark, toggleDarkMode } = useDarkMode();

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 transition-colors duration-300 overflow-hidden relative">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            backgroundPosition: ["0% 0%", "100% 100%"],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            repeatType: "reverse",
          }}
          className="absolute inset-0 opacity-30 dark:opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 50%, rgba(59, 130, 246, 0.3) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(168, 85, 247, 0.3) 0%, transparent 50%)",
            backgroundSize: "200% 200%",
          }}
        />
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400/20 dark:bg-blue-600/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-400/20 dark:bg-purple-600/20 rounded-full blur-3xl" />
      </div>
      <header className="relative container mx-auto px-4 py-6">
        <div className="flex justify-between items-center backdrop-blur-sm bg-white/50 dark:bg-gray-900/50 rounded-full px-6 py-3 border border-gray-200/50 dark:border-gray-700/50">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3"
          >
            <div className="relative">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 bg-linear-to-r from-blue-600 to-orange-900 rounded-lg blur opacity-50"
              />
              <Dumbbell className="relative w-7 h-7 text-blue-600 dark:text-blue-400" />
            </div>
            <h1 className="text-2xl font-bold bg-linear-to-r from-blue-600 via-orange-600 to-pink-600 bg-clip-text text-transparent">
              Fit-x-AI
            </h1>
          </motion.div>

          <div className="flex items-center gap-4">
            <nav className="hidden md:flex items-center gap-6">
              <a
                href="#about"
                className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-all font-medium relative group"
              >
                About
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-linear-to-r from-blue-600 to-orange-600 group-hover:w-full transition-all duration-300" />
              </a>
              <a
                href="#contact"
                className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-all font-medium relative group"
              >
                Contact
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-linear-to-r from-blue-600 to-purple-600 group-hover:w-full transition-all duration-300" />
              </a>
            </nav>

            <Button
              variant="outline"
              size="icon"
              onClick={toggleDarkMode}
              className="rounded-full border-gray-300 dark:border-gray-600 hover:scale-110 transition-transform"
            >
              {isDark ? (
                <Sun className="h-5 w-5 text-yellow-500" />
              ) : (
                <Moon className="h-5 w-5 text-blue-600" />
              )}
            </Button>
          </div>
        </div>
      </header>
      <main className="relative container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-center mb-16"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="inline-flex items-center gap-2 bg-linear-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 backdrop-blur-sm border border-blue-500/20 text-blue-600 dark:text-blue-400 px-5 py-2.5 rounded-full mb-8 shadow-lg"
            >
              <Sparkles className="w-4 h-4 animate-pulse" />
              <span className="text-sm font-semibold tracking-wide">
                AI-Powered Transformation
              </span>
              <Zap className="w-4 h-4 text-yellow-500 animate-pulse" />
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="text-6xl md:text-7xl lg:text-8xl font-black mb-6 leading-tight"
            >
              <span className="text-gray-900 dark:text-white">
                Build Muscle
              </span>
              <br />
              <span className="relative inline-block">
                <span className="absolute inset-0 bg-linear-to-r from-blue-600 via-purple-600 to-pink-600 blur-2xl opacity-30" />
                <span className="relative bg-linear-to-r from-blue-600 via-purple-600 to-cyan-600 bg-clip-text text-transparent">
                  With AI Precision
                </span>
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 mb-10 max-w-3xl mx-auto leading-relaxed"
            >
              Experience the future of fitness with{" "}
              <span className="font-semibold text-blue-600 dark:text-blue-400">
                AI-powered
              </span>{" "}
              personalized workouts and nutrition plans designed exclusively for
              you
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.7 }}
              className="flex flex-col sm:flex-row gap-5 justify-center items-center"
            >
              <Link href="/form">
                <Button
                  size="lg"
                  className="group relative overflow-hidden text-lg px-10 py-7 bg-linear-to-r from-blue-600 via-purple-600 to-pink-600 hover:shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 hover:scale-105"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    <Sparkles className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                    Start Your Journey
                  </span>
                  <motion.div
                    className="absolute inset-0 bg-linear-to-r from-pink-600 via-purple-600 to-blue-600"
                    initial={{ x: "100%" }}
                    whileHover={{ x: 0 }}
                    transition={{ duration: 0.3 }}
                  />
                </Button>
              </Link>
              <Link href="/saved-plans">
                <Button
                  size="lg"
                  variant="outline"
                  className="text-lg px-10 py-7 border-2 hover:bg-gray-50 dark:hover:bg-gray-900 transition-all duration-300 hover:scale-105 hover:border-purple-500"
                >
                  <Activity className="w-5 h-5 mr-2" />
                  View Plans
                </Button>
              </Link>
            </motion.div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.2 }}
            className="grid md:grid-cols-3 gap-8 mb-32"
          >
            {[
              {
                icon: "🎯",
                title: "Smart Personalization",
                description:
                  "AI analyzes 15+ data points to craft your perfect workout and meal plan",
                gradient: "from-blue-500 to-cyan-500",
              },
              {
                icon: "🎧",
                title: "Voice-Guided Sessions",
                description:
                  "Hands-free coaching with natural AI voice guidance throughout your workout",
                gradient: "from-purple-500 to-pink-500",
              },
              {
                icon: "📊",
                title: "Advanced Analytics",
                description:
                  "Track progress with scientific metrics, export reports, and achieve results",
                gradient: "from-orange-500 to-red-500",
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.3 + index * 0.15 }}
                whileHover={{ y: -10, transition: { duration: 0.2 } }}
                className="group relative"
              >
                <div
                  className={`absolute inset-0 bg-linear-to-br ${feature.gradient} opacity-0 group-hover:opacity-10 rounded-3xl blur-xl transition-all duration-500`}
                />
                <div className="relative h-full bg-white/60 dark:bg-gray-900/60 backdrop-blur-xl p-8 rounded-3xl border border-gray-200/50 dark:border-gray-700/50 hover:border-gray-300 dark:hover:border-gray-600 transition-all duration-300 shadow-lg hover:shadow-2xl">
                  <div
                    className={`text-6xl mb-5 transform group-hover:scale-110 transition-transform duration-300`}
                  >
                    {feature.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 group-hover:bg-linear-to-r group-hover:from-blue-600 group-hover:to-purple-600 group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                    {feature.description}
                  </p>
                  <div
                    className={`mt-6 h-1 w-0 group-hover:w-full bg-linear-to-r ${feature.gradient} rounded-full transition-all duration-500`}
                  />
                </div>
              </motion.div>
            ))}
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.5 }}
            className="relative mb-24"
            id="about"
          >
            <div className="absolute inset-0 bg-linear-to-r from-blue-600/10 via-purple-600/10 to-pink-600/10 rounded-3xl blur-3xl" />
            <div className="relative bg-white/60 dark:bg-gray-900/60 backdrop-blur-2xl rounded-3xl p-10 md:p-16 border border-gray-200/50 dark:border-gray-700/50 shadow-2xl">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-1 bg-linear-to-r from-blue-600 to-purple-600 rounded-full" />
                <h3 className="text-4xl md:text-5xl font-black bg-linear-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                  About AI Fitness Coach
                </h3>
              </div>
              <div className="grid md:grid-cols-2 gap-8 text-left">
                <div className="space-y-6">
                  <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                    AI Fitness Coach represents the{" "}
                    <span className="font-bold text-blue-600 dark:text-blue-400">
                      next evolution
                    </span>{" "}
                    in personalized health and wellness. Powered by cutting-edge
                    AI technology, we analyze your unique profile to create
                    workout routines and nutrition plans that are scientifically
                    optimized for your success.
                  </p>
                  <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                    Our advanced algorithms use the{" "}
                    <span className="font-semibold">
                      Mifflin-St Jeor formula
                    </span>{" "}
                    for precise calorie calculations, while considering your
                    medical history, injuries, sleep patterns, and dietary
                    preferences.
                  </p>
                </div>
                <div className="space-y-6">
                  <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                    Whether you&apos;re targeting weight loss, muscle gain,
                    improved endurance, or overall wellness, our AI crafts a
                    roadmap that&apos;s{" "}
                    <span className="font-bold text-purple-600 dark:text-purple-400">
                      safe, effective, and sustainable
                    </span>
                    .
                  </p>
                  <div className="flex items-start gap-4 p-5 bg-linear-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-2xl border border-blue-200/50 dark:border-blue-700/50">
                    <Heart className="w-7 h-7 text-red-500 shrink-0 mt-1 animate-pulse" />
                    <div>
                      <div className="font-bold text-gray-900 dark:text-white mb-1">
                        Built with Purpose
                      </div>
                      <p className="text-sm text-gray-700 dark:text-gray-300">
                        Every feature is designed with your health, safety, and
                        long-term success in mind
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.7 }}
            className="text-center mb-20"
            id="contact"
          >
            <div className="flex items-center justify-center gap-3 mb-8">
              <div className="w-12 h-1 bg-linear-to-r from-blue-600 to-purple-600 rounded-full" />
              <h3 className="text-4xl md:text-5xl font-black bg-linear-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                Let&apos;s Connect
              </h3>
              <div className="w-12 h-1 bg-linear-to-r from-purple-600 to-pink-600 rounded-full" />
            </div>
            <p className="text-xl text-gray-600 dark:text-gray-400 mb-12 max-w-2xl mx-auto">
              Have questions, feedback, or ideas? We&apos;re all ears!
              <span className="block mt-2 text-lg">
                Reach out and let&apos;s make fitness better together 🚀
              </span>
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              {[
                {
                  href: "mailto:pkcofficial24@gmail.com",
                  icon: Mail,
                  label: "Email Us",
                  color: "blue",
                  hoverColor: "hover:from-blue-600 hover:to-cyan-600",
                },
                {
                  href: "https://github.com/mr-dev-prince",
                  icon: Github,
                  label: "GitHub",
                  color: "gray",
                  hoverColor: "hover:from-gray-700 hover:to-gray-900",
                  target: true,
                },
                {
                  href: "https://linkedin.com/in/princechaurasia",
                  icon: Linkedin,
                  label: "LinkedIn",
                  color: "blue",
                  hoverColor: "hover:from-blue-700 hover:to-blue-900",
                  target: true,
                },
              ].map((contact, index) => (
                <motion.a
                  key={index}
                  href={contact.href}
                  target={contact.target ? "_blank" : undefined}
                  rel={contact.target ? "noopener noreferrer" : undefined}
                  whileHover={{ scale: 1.05, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                  className={`group relative overflow-hidden flex items-center gap-3 bg-white dark:bg-gray-900 px-8 py-4 rounded-2xl border-2 border-gray-200 dark:border-gray-700 ${contact.hoverColor} hover:text-white transition-all duration-300 shadow-lg hover:shadow-2xl`}
                >
                  <contact.icon className="w-6 h-6 relative z-10 group-hover:scale-110 transition-transform" />
                  <span className="font-bold text-lg relative z-10">
                    {contact.label}
                  </span>
                  <motion.div
                    className={`absolute inset-0 bg-linear-to-r ${contact.hoverColor.replace(
                      "hover:",
                      ""
                    )}`}
                    initial={{ x: "-100%" }}
                    whileHover={{ x: 0 }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>
      </main>
      <footer className="relative border-t border-gray-200 dark:border-gray-800 bg-white/50 dark:bg-gray-900/50 backdrop-blur-xl">
        <div className="container mx-auto px-4 py-10 text-center">
          <div className="mb-4">
            <div className="inline-flex items-center gap-2 mb-3">
              <Dumbbell className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              <span className="font-bold text-lg bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                AI Fitness Coach
              </span>
            </div>
          </div>
          <p className="text-gray-600 dark:text-gray-400 mb-2">
            Built with <span className="text-red-500">❤️</span> using Next.js,
            Tailwind CSS, and AI
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-500">
            © 2025 AI Fitness Coach. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
