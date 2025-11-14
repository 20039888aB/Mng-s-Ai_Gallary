'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Lock, AlertCircle } from 'lucide-react'

export default function SignupPage() {
  const router = useRouter()

  // Redirect to login immediately - registration is disabled
  useEffect(() => {
    router.replace('/login')
  }, [router])

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        animate={{ opacity: 1, y: 0 }} 
        transition={{ duration: 0.6 }} 
        className="max-w-md w-full"
      >
        <div className="text-center mb-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="w-20 h-20 bg-gradient-to-r from-red-500 to-orange-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Lock className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-3xl font-display font-bold text-white mb-2">
              Registration Disabled
            </h1>
            <p className="text-white/70">This is a personal portfolio</p>
          </motion.div>
        </div>
        <div className="card p-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-center space-y-4"
          >
            <div className="p-4 bg-yellow-500/20 border border-yellow-500/30 rounded-lg flex items-center justify-center space-x-2 text-yellow-300 mb-4">
              <AlertCircle className="w-5 h-5" />
              <span className="text-sm">Registration is not available</span>
            </div>
            <p className="text-white/80 text-sm">
              This is a personal portfolio gallery accessible only by the admin.
              Public registration is disabled.
            </p>
            <Link 
              href="/login" 
              className="block w-full btn-primary mt-6 text-center"
            >
              Go to Login
            </Link>
          </motion.div>
        </div>
      </motion.div>
    </div>
  )
}


