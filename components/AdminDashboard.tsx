'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { useSession } from 'next-auth/react'
import Image from 'next/image'
import { 
  Upload, 
  Image as ImageIcon, 
  Users, 
  Settings, 
  BarChart3,
  Camera,
  Plus,
  Grid3x3,
  List,
  Search,
  Filter,
  User,
  Check,
  X,
  Loader2
} from 'lucide-react'
import Link from 'next/link'

interface AdminDashboardProps {
  user: {
    id: string
    username: string
    email: string
    role: string
  }
}

export default function AdminDashboard({ user }: AdminDashboardProps) {
  const router = useRouter()
  const { data: session, update } = useSession()
  const [stats, setStats] = useState({
    totalPhotos: 0,
    totalViews: 0,
    totalLikes: 0,
    recentUploads: 0,
  })
  const [loading, setLoading] = useState(true)
  const [uploadingAvatar, setUploadingAvatar] = useState(false)
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null)
  const [avatarFile, setAvatarFile] = useState<File | null>(null)

  useEffect(() => {
    fetchStats()
  }, [])

  const fetchStats = async () => {
    try {
      const response = await fetch('/api/photos?limit=1000')
      if (response.ok) {
        const data = await response.json()
        if (data.success) {
          const photos = data.data || []
          setStats({
            totalPhotos: photos.length,
            totalViews: photos.reduce((sum: number, p: any) => sum + (p.views || 0), 0),
            totalLikes: photos.reduce((sum: number, p: any) => sum + (p.likes || 0), 0),
            recentUploads: photos.filter((p: any) => {
              const uploadDate = new Date(p.dateUploaded)
              const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
              return uploadDate > weekAgo
            }).length,
          })
        }
      }
    } catch (error) {
      console.error('Error fetching stats:', error)
    } finally {
      setLoading(false)
    }
  }

  const statCards = [
    {
      title: 'Total Photos',
      value: stats.totalPhotos,
      icon: ImageIcon,
      color: 'from-blue-500 to-cyan-500',
      link: '/',
    },
    {
      title: 'Total Views',
      value: stats.totalViews.toLocaleString(),
      icon: BarChart3,
      color: 'from-purple-500 to-pink-500',
    },
    {
      title: 'Total Likes',
      value: stats.totalLikes.toLocaleString(),
      icon: Camera,
      color: 'from-red-500 to-orange-500',
    },
    {
      title: 'Recent Uploads',
      value: stats.recentUploads,
      icon: Plus,
      color: 'from-green-500 to-emerald-500',
      link: '/upload',
    },
  ]

  const handleAvatarSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert('File size must be less than 5MB')
        return
      }
      if (!file.type.startsWith('image/')) {
        alert('Please select an image file')
        return
      }
      setAvatarFile(file)
      const reader = new FileReader()
      reader.onloadend = () => {
        setAvatarPreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleAvatarUpload = async () => {
    if (!avatarFile) return

    setUploadingAvatar(true)
    try {
      const formData = new FormData()
      formData.append('file', avatarFile)

      const response = await fetch('/api/profile/upload-avatar', {
        method: 'POST',
        body: formData,
      })

      const data = await response.json()

      if (data.success) {
        // Update session with new avatar
        await update({
          avatar: data.data.avatar
        })
        setAvatarPreview(null)
        setAvatarFile(null)
        alert('Profile picture updated successfully!')
        // Refresh the page to show updated avatar
        window.location.reload()
      } else {
        alert(data.message || 'Failed to upload profile picture')
      }
    } catch (error) {
      console.error('Error uploading avatar:', error)
      alert('Failed to upload profile picture')
    } finally {
      setUploadingAvatar(false)
    }
  }

  const cancelAvatarUpload = () => {
    setAvatarPreview(null)
    setAvatarFile(null)
  }

  const quickActions = [
    {
      title: 'Upload Photos',
      description: 'Add new photos to your gallery',
      icon: Upload,
      href: '/upload',
      color: 'bg-gradient-to-br from-blue-500 to-cyan-500',
    },
    {
      title: 'View Gallery',
      description: 'Browse all your photos',
      icon: Grid3x3,
      href: '/',
      color: 'bg-gradient-to-br from-purple-500 to-pink-500',
    },
    {
      title: 'Categories',
      description: 'Manage photo categories',
      icon: Filter,
      href: '/categories',
      color: 'bg-gradient-to-br from-green-500 to-emerald-500',
    },
    {
      title: 'Settings',
      description: 'Configure your gallery',
      icon: Settings,
      href: '/about',
      color: 'bg-gradient-to-br from-orange-500 to-red-500',
    },
  ]

  return (
    <div>
          {/* Profile Picture Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="card p-6 mb-8"
          >
            <h2 className="text-xl font-display font-bold text-white mb-4">Profile Picture</h2>
            <div className="flex items-center space-x-6">
              <div className="relative">
                {session?.user?.avatar || avatarPreview ? (
                  <div className="relative w-24 h-24 rounded-full overflow-hidden ring-4 ring-white/20">
                    <Image
                      src={avatarPreview || session?.user?.avatar || ''}
                      alt={user.username}
                      width={96}
                      height={96}
                      className="object-cover w-full h-full"
                      unoptimized
                    />
                  </div>
                ) : (
                  <div className="w-24 h-24 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 flex items-center justify-center ring-4 ring-white/20">
                    <User className="w-12 h-12 text-white" />
                  </div>
                )}
              </div>
              <div className="flex-1">
                <div className="flex items-center space-x-4">
                  <label className="btn-primary cursor-pointer relative">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleAvatarSelect}
                      className="absolute inset-0 opacity-0 cursor-pointer"
                      disabled={uploadingAvatar}
                    />
                    {uploadingAvatar ? (
                      <span className="flex items-center space-x-2">
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Uploading...</span>
                      </span>
                    ) : (
                      <span className="flex items-center space-x-2">
                        <Upload className="w-4 h-4" />
                        <span>{avatarPreview ? 'Change Picture' : 'Upload Picture'}</span>
                      </span>
                    )}
                  </label>
                  {avatarPreview && (
                    <>
                      <button
                        onClick={handleAvatarUpload}
                        disabled={uploadingAvatar}
                        className="btn-primary flex items-center space-x-2"
                      >
                        <Check className="w-4 h-4" />
                        <span>Save</span>
                      </button>
                      <button
                        onClick={cancelAvatarUpload}
                        disabled={uploadingAvatar}
                        className="btn-ghost flex items-center space-x-2"
                      >
                        <X className="w-4 h-4" />
                        <span>Cancel</span>
                      </button>
                    </>
                  )}
                </div>
                <p className="text-white/60 text-sm mt-2">
                  Upload a profile picture (max 5MB, JPG/PNG)
                </p>
              </div>
            </div>
          </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {statCards.map((stat, index) => {
            const Icon = stat.icon
            const content = (
              <motion.div
                key={stat.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`card p-6 bg-gradient-to-br ${stat.color} relative overflow-hidden group cursor-pointer`}
                onClick={() => stat.link && router.push(stat.link)}
              >
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <Icon className="w-8 h-8 text-white/90" />
                    <div className="w-12 h-12 bg-white/20 rounded-full blur-xl group-hover:blur-2xl transition-all duration-300" />
                  </div>
                  <h3 className="text-white/80 text-sm font-medium mb-1">{stat.title}</h3>
                  <p className="text-3xl font-bold text-white">{loading ? '...' : stat.value}</p>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.div>
            )

            return stat.link ? (
              <Link key={stat.title} href={stat.link}>
                {content}
              </Link>
            ) : (
              content
            )
          })}
        </div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-8"
        >
          <h2 className="text-2xl font-display font-bold text-white mb-6">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {quickActions.map((action, index) => {
              const Icon = action.icon
              return (
                <Link key={action.title} href={action.href}>
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className={`card p-6 ${action.color} relative overflow-hidden group cursor-pointer`}
                  >
                    <div className="relative z-10">
                      <Icon className="w-10 h-10 text-white mb-4" />
                      <h3 className="text-white font-semibold text-lg mb-2">{action.title}</h3>
                      <p className="text-white/80 text-sm">{action.description}</p>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </motion.div>
                </Link>
              )
            })}
          </div>
        </motion.div>

        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="card p-6"
        >
          <h2 className="text-2xl font-display font-bold text-white mb-4">Recent Activity</h2>
          <div className="space-y-4">
            <div className="flex items-center space-x-4 p-4 bg-white/5 rounded-lg">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center">
                <Upload className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <p className="text-white font-medium">Gallery Management</p>
                <p className="text-white/60 text-sm">Upload and manage your photos</p>
              </div>
              <Link href="/upload" className="btn-primary">
                Go to Upload
              </Link>
            </div>
          </div>
        </motion.div>
    </div>
  )
}

