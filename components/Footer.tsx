'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Camera, Heart, Github, Twitter, Instagram, Mail } from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    { name: 'GitHub', icon: Github, href: '#' },
    { name: 'Twitter', icon: Twitter, href: '#' },
    { name: 'Instagram', icon: Instagram, href: '#' },
    { name: 'Email', icon: Mail, href: 'mailto:hello@felixgallery.com' },
  ]

  const quickLinks = [
    { name: 'About', href: '/about' },
    { name: 'Categories', href: '/categories' },
    { name: 'Upload', href: '/upload' },
    { name: 'Login', href: '/login' },
  ]

  return (
    <footer className="relative mt-auto">
      {/* Background with subtle gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent backdrop-blur-sm" />
      
      <div className="relative container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <div className="flex items-center space-x-2 mb-4">
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
                className="relative"
              >
                <Camera className="w-8 h-8 text-primary-400" />
                <div className="absolute -inset-1 bg-gradient-to-r from-primary-500/20 to-accent-500/20 rounded-full blur opacity-0 hover:opacity-100 transition-opacity duration-300" />
              </motion.div>
              <div>
                <h3 className="text-xl font-display font-bold text-white">
                  Felix Gallery
                </h3>
                <p className="text-sm text-white/60">Life in Pictures</p>
              </div>
            </div>
            
            <p className="text-white/70 mb-6 max-w-md leading-relaxed">
              Capturing and sharing life's most precious moments through stunning photography. 
              Every image tells a story, and every story deserves to be beautifully presented.
            </p>

            {/* Social Links */}
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => {
                const Icon = social.icon
                return (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    viewport={{ once: true }}
                    className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white/70 hover:text-white hover:bg-white/20 transition-all duration-300"
                    aria-label={social.name}
                  >
                    <Icon className="w-4 h-4" />
                  </motion.a>
                )
              })}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <motion.li
                  key={link.name}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Link
                    href={link.href}
                    className="text-white/70 hover:text-white transition-colors duration-300 hover:underline"
                  >
                    {link.name}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

            {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <h4 className="text-lg font-semibold text-white mb-4">Quick Contacts</h4>
            <div className="space-y-2 text-white/80 text-sm">
              <a href="mailto:fmngolaonyango@gmail.com" className="hover:text-white transition-colors">Email: fmngolaonyango@gmail.com</a>
              <a href="tel:0115138594" className="block hover:text-white transition-colors">Phone: 0115138594</a>
              <p>Founder: <span className="text-white">Felix Mngola Onyango</span></p>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row items-center justify-center text-center gap-2 md:gap-4 text-sm text-white/60"
        >
          <div className="flex items-center space-x-2 mb-4 md:mb-0">
            <span>© {currentYear} Felix Gallery. All rights reserved.</span>
          </div>
          
          <div className="flex items-center space-x-2">
            <span>Made with</span>
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1, repeat: Infinity, repeatDelay: 2 }}
            >
              <Heart className="w-4 h-4 text-red-500 fill-current" />
            </motion.div>
            <span>using Next.js</span>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}

export default Footer