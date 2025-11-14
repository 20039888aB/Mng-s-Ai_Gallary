'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useSession, signOut } from 'next-auth/react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { 
  Menu, 
  X, 
  Camera, 
  Upload, 
  User, 
  LogOut, 
  Home,
  Search,
  Heart,
  Settings,
  ChevronDown,
  UserCircle
} from 'lucide-react'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { data: session } = useSession()
  const pathname = usePathname()
  const dropdownRef = useRef<HTMLDivElement>(null)

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close mobile menu when route changes
  useEffect(() => {
    setIsOpen(false)
  }, [pathname])

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsProfileDropdownOpen(false)
      }
    }

    if (isProfileDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isProfileDropdownOpen])

  // Navigation items (Admin removed - only accessible via direct URL)
  const navItems = [
    { name: 'Home', href: '/', icon: Home },
    { name: 'Categories', href: '/categories', icon: Search },
    { name: 'Upload', href: '/upload', icon: Upload },
  ]

  const handleSignOut = async () => {
    setIsProfileDropdownOpen(false)
    await signOut({ callbackUrl: '/login' })
  }

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled 
            ? 'backdrop-blur-glass shadow-lg' 
            : 'bg-transparent'
        }`}
      >
        <nav className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" prefetch={true} className="flex items-center space-x-3 group">
              <motion.div
                whileHover={{ rotate: 360, scale: 1.05 }}
                transition={{ duration: 0.6 }}
                className="relative"
              >
                {/* Logo Image */}
                <div className="relative w-12 h-12 md:w-14 md:h-14 flex items-center justify-center">
                  <Image
                    src="/images/Mng's Ai Gallary.png"
                    alt="Mng's AI Gallery Logo"
                    width={56}
                    height={56}
                    className="object-contain"
                    priority
                    unoptimized
                  />
                </div>
                <div className="absolute -inset-1 bg-gradient-to-r from-primary-500/20 to-accent-500/20 rounded-full blur group-hover:blur-md transition-all duration-300 opacity-0 group-hover:opacity-100" />
              </motion.div>
              <div>
                <h1 className="text-xl md:text-2xl font-display font-bold text-gradient">
                  Mng's AI Gallery
                </h1>
                <p className="text-xs text-white/60 font-light">Life in Pictures</p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {navItems.map((item) => {
                const Icon = item.icon
                const isActive = pathname === item.href
                
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    prefetch={true}
                    className={`nav-link flex items-center space-x-2 ${
                      isActive ? 'text-white after:w-full' : ''
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.name}</span>
                  </Link>
                )
              })}

              {/* User Profile Dropdown */}
              {session ? (
                <div className="relative" ref={dropdownRef}>
                  <motion.button
                    onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center space-x-2 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 transition-all duration-200"
                  >
                    {session.user?.avatar ? (
                      <div className="relative w-8 h-8 rounded-full overflow-hidden ring-2 ring-white/20">
                        <Image
                          src={session.user.avatar}
                          alt={session.user.nickname || session.user.username || 'User'}
                          width={32}
                          height={32}
                          className="object-cover w-full h-full"
                          unoptimized
                        />
                      </div>
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 flex items-center justify-center ring-2 ring-white/20">
                        <User className="w-4 h-4 text-white" />
                      </div>
                    )}
                    <span className="text-sm font-medium text-white hidden lg:inline">
                      {session.user?.nickname || session.user.username}
                    </span>
                    <ChevronDown 
                      className={`w-4 h-4 text-white transition-transform duration-200 ${
                        isProfileDropdownOpen ? 'rotate-180' : ''
                      }`} 
                    />
                  </motion.button>

                  {/* Dropdown Menu */}
                  <AnimatePresence>
                    {isProfileDropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        className="absolute right-0 mt-2 w-56 bg-white/10 backdrop-blur-xl rounded-xl border border-white/20 shadow-2xl overflow-hidden"
                      >
                        {/* User Info */}
                        <div className="p-4 border-b border-white/10">
                          <div className="flex items-center space-x-3">
                            {session.user?.avatar ? (
                              <div className="relative w-10 h-10 rounded-full overflow-hidden ring-2 ring-white/20">
                                <Image
                                  src={session.user.avatar}
                                  alt={session.user.nickname || session.user.username || 'User'}
                                  width={40}
                                  height={40}
                                  className="object-cover w-full h-full"
                                  unoptimized
                                />
                              </div>
                            ) : (
                              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 flex items-center justify-center ring-2 ring-white/20">
                                <User className="w-5 h-5 text-white" />
                              </div>
                            )}
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-semibold text-white truncate">
                                {session.user?.nickname || session.user.username}
                              </p>
                              <p className="text-xs text-white/60 truncate">
                                {session.user.email}
                              </p>
                            </div>
                          </div>
                        </div>

                        {/* Menu Items */}
                        <div className="py-2">
                          <Link
                            href="/profile"
                            onClick={() => setIsProfileDropdownOpen(false)}
                            className="flex items-center space-x-3 px-4 py-2 text-white/80 hover:bg-white/10 hover:text-white transition-all duration-200"
                          >
                            <UserCircle className="w-4 h-4" />
                            <span className="text-sm font-medium">My Profile</span>
                          </Link>
                          <Link
                            href="/admin"
                            onClick={() => setIsProfileDropdownOpen(false)}
                            className="flex items-center space-x-3 px-4 py-2 text-white/80 hover:bg-white/10 hover:text-white transition-all duration-200"
                          >
                            <Settings className="w-4 h-4" />
                            <span className="text-sm font-medium">Admin Dashboard</span>
                          </Link>
                        </div>

                        {/* Sign Out */}
                        <div className="border-t border-white/10 p-2">
                          <button
                            onClick={handleSignOut}
                            className="w-full flex items-center space-x-3 px-4 py-2 text-red-300 hover:bg-red-500/20 rounded-lg transition-all duration-200"
                          >
                            <LogOut className="w-4 h-4" />
                            <span className="text-sm font-medium">Sign Out</span>
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <Link href="/login" className="btn-primary">
                  Sign In
                </Link>
              )}
            </div>

            {/* Mobile Menu Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20"
            >
              <AnimatePresence mode="wait">
                {isOpen ? (
                  <motion.div
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <X className="w-6 h-6 text-white" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Menu className="w-6 h-6 text-white" />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 md:hidden"
              onClick={() => setIsOpen(false)}
            />

            {/* Slide Menu */}
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 left-0 h-full w-80 max-w-[85vw] bg-gradient-primary backdrop-blur-glass z-50 md:hidden"
            >
              <div className="flex flex-col h-full">
                {/* Header */}
                <div className="p-6 border-b border-white/20">
                  <div className="flex items-center space-x-3">
                    <div className="relative w-10 h-10 flex items-center justify-center">
                      <Image
                        src="/images/Mng's Ai Gallary.png"
                        alt="Mng's AI Gallery Logo"
                        width={40}
                        height={40}
                        className="object-contain"
                        unoptimized
                      />
                    </div>
                    <div>
                      <h2 className="text-xl font-display font-bold text-white">
                        Mng's AI Gallery
                      </h2>
                      <p className="text-sm text-white/60">Life in Pictures</p>
                    </div>
                  </div>
                </div>

                {/* User Info */}
                {session && (
                  <div className="p-6 border-b border-white/10">
                    <div className="flex items-center space-x-3">
                      {session.user?.avatar ? (
                        <div className="relative w-12 h-12 rounded-full overflow-hidden ring-2 ring-white/20">
                          <Image
                            src={session.user.avatar}
                            alt={session.user.nickname || session.user.username || 'User'}
                            width={48}
                            height={48}
                            className="object-cover w-full h-full"
                            unoptimized
                          />
                        </div>
                      ) : (
                        <div className="w-12 h-12 rounded-full bg-gradient-to-r from-primary-400 to-accent-400 flex items-center justify-center">
                          <User className="w-6 h-6 text-white" />
                        </div>
                      )}
                      <div>
                        <h3 className="font-semibold text-white">
                          {session.user?.nickname || session.user.username}
                        </h3>
                        <p className="text-sm text-white/60">{session.user.email}</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Navigation Items */}
                <nav className="flex-1 px-6 py-4">
                  <ul className="space-y-2">
                    {navItems.map((item, index) => {
                      const Icon = item.icon
                      const isActive = pathname === item.href
                      
                      return (
                        <motion.li
                          key={item.name}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                        >
                          <Link
                            href={item.href}
                            className={`flex items-center space-x-3 p-3 rounded-xl transition-all duration-200 ${
                              isActive
                                ? 'bg-white/20 text-white shadow-lg'
                                : 'text-white/80 hover:bg-white/10 hover:text-white'
                            }`}
                          >
                            <Icon className="w-5 h-5" />
                            <span className="font-medium">{item.name}</span>
                          </Link>
                        </motion.li>
                      )
                    })}
                  </ul>
                </nav>

                {/* Bottom Actions */}
                <div className="p-6 border-t border-white/10 space-y-2">
                  {session ? (
                    <>
                      <Link
                        href="/profile"
                        className="flex items-center space-x-3 p-3 rounded-xl text-white/80 hover:bg-white/10 hover:text-white transition-all duration-200"
                      >
                        <UserCircle className="w-5 h-5" />
                        <span className="font-medium">My Profile</span>
                      </Link>
                      <Link
                        href="/admin"
                        className="flex items-center space-x-3 p-3 rounded-xl text-white/80 hover:bg-white/10 hover:text-white transition-all duration-200"
                      >
                        <Settings className="w-5 h-5" />
                        <span className="font-medium">Admin Dashboard</span>
                      </Link>
                      <button
                        onClick={handleSignOut}
                        className="w-full flex items-center justify-center space-x-3 p-3 rounded-xl bg-red-500/20 text-red-300 hover:bg-red-500/30 transition-all duration-200"
                      >
                        <LogOut className="w-5 h-5" />
                        <span className="font-medium">Sign Out</span>
                      </button>
                    </>
                  ) : (
                    <Link
                      href="/login"
                      className="block w-full text-center btn-primary"
                    >
                      Sign In
                    </Link>
                  )}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}

export default Navbar
