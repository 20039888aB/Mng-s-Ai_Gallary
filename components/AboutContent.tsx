'use client'

import { motion } from 'framer-motion'
import { Mail, Phone, Sparkles, Brain, GalleryHorizontalEnd } from 'lucide-react'

export default function AboutContent() {
  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="card p-8">
          <div className="flex items-start gap-4 mb-6">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-r from-primary-500 to-accent-500 flex items-center justify-center">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-display font-bold text-white mb-1">About Mng's AI Gallery</h1>
              <p className="text-white/70">Where Imagination Meets Intelligence</p>
            </div>
          </div>

          <div className="space-y-4 text-white/80 leading-relaxed">
            <p>
              Welcome to <span className="text-gradient font-semibold">Mng's AI Gallery</span>, a visionary digital space where art and artificial intelligence unite to create something truly extraordinary. Founded by <span className="font-medium">Mr. Felix Mngola Onyango</span>, a passionate innovator and technology enthusiast, this gallery showcases the limitless creativity of machines guided by human imagination.
            </p>
            <p>
              Our goal is simple — to inspire, amaze, and redefine how people experience visual art. Every image you see here is a product of intelligent algorithms, trained to understand beauty, emotion, and storytelling.
            </p>
            <p>
              From nostalgic <span className="font-medium">Oldies</span> to joyful <span className="font-medium">Birthday Moments</span>, from innocent <span className="font-medium">Child Portraits</span> to surreal <span className="font-medium">Abstract Art</span>, each collection captures a unique expression of AI's artistic soul.
            </p>
            <p>
              Here at Mng's AI Gallery, we believe art has evolved — it's no longer just painted, it's generated. And yet, it still speaks to the human heart.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
              <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                <h3 className="text-white font-semibold mb-2 flex items-center gap-2"><Sparkles className="w-4 h-4" /> Our Mission</h3>
                <p className="text-white/70 text-sm">To merge human creativity with artificial intelligence, producing visual masterpieces that bridge the gap between technology and emotion.</p>
              </div>
              <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                <h3 className="text-white font-semibold mb-2 flex items-center gap-2"><GalleryHorizontalEnd className="w-4 h-4" /> Our Vision</h3>
                <p className="text-white/70 text-sm">To become a leading digital art platform that inspires creators, challenges norms, and introduces people to the beauty of AI-generated artistry.</p>
              </div>
            </div>

            <blockquote className="mt-6 p-4 bg-gradient-to-br from-primary-500/10 to-accent-500/10 border border-white/10 rounded-xl italic text-white/80">
              "AI art isn't just pixels — it's the future of storytelling, emotion, and creativity. I built this gallery so that anyone, anywhere, can witness what happens when intelligence dreams in color."
            </blockquote>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <a href="mailto:fmngolaonyango@gmail.com" className="flex items-center gap-3 p-3 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                <Mail className="w-5 h-5 text-primary-400" />
                <span className="text-white">fmngolaonyango@gmail.com</span>
              </a>
              <a href="tel:0115138594" className="flex items-center gap-3 p-3 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                <Phone className="w-5 h-5 text-primary-400" />
                <span className="text-white">0115138594</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

