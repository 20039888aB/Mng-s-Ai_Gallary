'use client'

import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import Image from 'next/image'
import PageTemplate from '../../components/PageTemplate'
import LoadingSpinner from '../../components/LoadingSpinner'
import { User, Save, Loader2, Camera, Smile, FileText, AtSign, X } from 'lucide-react'
import EmojiPicker from 'emoji-picker-react'

export default function ProfilePage() {
  const { data: session, status, update } = useSession()
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [showEmojiPicker, setShowEmojiPicker] = useState(false)
  const [emojiPickerField, setEmojiPickerField] = useState<string | null>(null)
  const [profileData, setProfileData] = useState({
    nickname: '',
    bio: '',
    description: '',
    avatar: '',
  })

  useEffect(() => {
    if (status === 'unauthenticated' || (session && session.user?.role !== 'admin')) {
      router.push('/login')
    } else if (session) {
      fetchProfile()
    }
  }, [session, status, router])

  const fetchProfile = async () => {
    try {
      const response = await fetch('/api/profile')
      const data = await response.json()

      if (data.success) {
        setProfileData({
          nickname: data.data.nickname || '',
          bio: data.data.bio || '',
          description: data.data.description || '',
          avatar: data.data.avatar || '',
        })
      }
    } catch (error) {
      console.error('Error fetching profile:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleInputChange = (field: string, value: string) => {
    setProfileData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleEmojiClick = (emojiData: any) => {
    if (emojiPickerField) {
      const emoji = emojiData.emoji
      setProfileData(prev => ({
        ...prev,
        [emojiPickerField]: (prev[emojiPickerField as keyof typeof prev] || '') + emoji
      }))
    }
    setShowEmojiPicker(false)
    setEmojiPickerField(null)
  }

  const handleSave = async () => {
    setSaving(true)
    setError('')
    setSuccess('')

    try {
      const response = await fetch('/api/profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(profileData),
      })

      const data = await response.json()

      if (data.success) {
        setSuccess('Profile updated successfully!')
        // Update session
        await update({
          nickname: data.data.nickname,
          bio: data.data.bio,
          description: data.data.description,
          avatar: data.data.avatar,
        })
        setTimeout(() => {
          setSuccess('')
        }, 3000)
      } else {
        setError(data.message || 'Failed to update profile')
      }
    } catch (error: any) {
      console.error('Error updating profile:', error)
      setError('Failed to update profile. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  if (status === 'loading' || loading) {
    return <LoadingSpinner text="Loading profile..." />
  }

  if (!session || session.user?.role !== 'admin') {
    return null
  }

  return (
    <PageTemplate
      title="My Profile"
      subtitle="Manage your profile information and preferences"
      backgroundImage="/images/download (10).jpeg"
    >
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Profile Picture Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card p-8"
        >
          <h2 className="text-2xl font-display font-bold text-white mb-6 flex items-center">
            <Camera className="w-6 h-6 mr-2" />
            Profile Picture
          </h2>
          <div className="flex items-center space-x-6">
            <div className="relative">
              {profileData.avatar || session.user?.avatar ? (
                <div className="relative w-32 h-32 rounded-full overflow-hidden ring-4 ring-white/20">
                  <Image
                    src={profileData.avatar || session.user?.avatar || ''}
                    alt={session.user.username || 'User'}
                    width={128}
                    height={128}
                    className="object-cover w-full h-full"
                    unoptimized
                  />
                </div>
              ) : (
                <div className="w-32 h-32 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 flex items-center justify-center ring-4 ring-white/20">
                  <User className="w-16 h-16 text-white" />
                </div>
              )}
            </div>
            <div className="flex-1">
              <p className="text-white/70 mb-4">
                Your profile picture is managed in the Admin Dashboard. Go to <a href="/admin" className="text-primary-400 hover:underline">Admin Dashboard</a> to upload a new picture.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Profile Information */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="card p-8"
        >
          <h2 className="text-2xl font-display font-bold text-white mb-6 flex items-center">
            <User className="w-6 h-6 mr-2" />
            Profile Information
          </h2>

          <div className="space-y-6">
            {/* Username (Read-only) */}
            <div>
              <label className="block text-white font-semibold mb-2 flex items-center">
                <AtSign className="w-4 h-4 mr-2" />
                Username
              </label>
              <input
                type="text"
                value={session.user.username || ''}
                disabled
                className="input-field opacity-60 cursor-not-allowed"
              />
              <p className="text-white/50 text-sm mt-1">Username cannot be changed</p>
            </div>

            {/* Email (Read-only) */}
            <div>
              <label className="block text-white font-semibold mb-2">
                Email
              </label>
              <input
                type="email"
                value={session.user.email || ''}
                disabled
                className="input-field opacity-60 cursor-not-allowed"
              />
              <p className="text-white/50 text-sm mt-1">Email cannot be changed</p>
            </div>

            {/* Nickname */}
            <div>
              <label className="block text-white font-semibold mb-2 flex items-center">
                <Smile className="w-4 h-4 mr-2" />
                Nickname
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={profileData.nickname}
                  onChange={(e) => handleInputChange('nickname', e.target.value)}
                  className="input-field pr-12"
                  placeholder="Your nickname or display name..."
                  maxLength={50}
                />
                <button
                  type="button"
                  onClick={() => {
                    setShowEmojiPicker(!showEmojiPicker)
                    setEmojiPickerField('nickname')
                  }}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-white/60 hover:text-white transition-colors"
                >
                  <Smile className="w-5 h-5" />
                </button>
              </div>
              <p className="text-white/50 text-sm mt-1">Add a fun nickname with emojis!</p>
            </div>

            {/* Bio */}
            <div>
              <label className="block text-white font-semibold mb-2 flex items-center">
                <FileText className="w-4 h-4 mr-2" />
                Bio
              </label>
              <div className="relative">
                <textarea
                  value={profileData.bio}
                  onChange={(e) => handleInputChange('bio', e.target.value)}
                  rows={3}
                  className="input-field resize-none pr-12"
                  placeholder="A short bio about yourself..."
                  maxLength={200}
                />
                <button
                  type="button"
                  onClick={() => {
                    setShowEmojiPicker(!showEmojiPicker)
                    setEmojiPickerField('bio')
                  }}
                  className="absolute right-3 top-3 text-white/60 hover:text-white transition-colors"
                >
                  <Smile className="w-5 h-5" />
                </button>
              </div>
              <p className="text-white/50 text-sm mt-1">{profileData.bio.length}/200 characters</p>
            </div>

            {/* Description */}
            <div>
              <label className="block text-white font-semibold mb-2 flex items-center">
                <FileText className="w-4 h-4 mr-2" />
                Description
              </label>
              <div className="relative">
                <textarea
                  value={profileData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  rows={6}
                  className="input-field resize-none pr-12"
                  placeholder="Tell us more about yourself, your interests, and what you love..."
                />
                <button
                  type="button"
                  onClick={() => {
                    setShowEmojiPicker(!showEmojiPicker)
                    setEmojiPickerField('description')
                  }}
                  className="absolute right-3 top-3 text-white/60 hover:text-white transition-colors"
                >
                  <Smile className="w-5 h-5" />
                </button>
              </div>
              <p className="text-white/50 text-sm mt-1">Add a detailed description about yourself</p>
            </div>

          </div>
        </motion.div>

        {/* Emoji Picker - Fixed Position */}
        {showEmojiPicker && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed z-50 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
          >
            <div className="bg-white/10 backdrop-blur-xl rounded-xl border border-white/20 p-2 shadow-2xl">
              <div className="flex justify-between items-center mb-2">
                <span className="text-white text-sm font-medium">Pick an emoji</span>
                <button
                  onClick={() => {
                    setShowEmojiPicker(false)
                    setEmojiPickerField(null)
                  }}
                  className="text-white/60 hover:text-white transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <EmojiPicker
                onEmojiClick={handleEmojiClick}
                width={350}
                height={400}
                previewConfig={{ showPreview: false }}
                theme="dark"
              />
            </div>
          </motion.div>
        )}

        {/* Error/Success Messages */}
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-4 bg-red-500/20 border-2 border-red-500/50 rounded-lg flex items-center space-x-2 text-red-300"
          >
            <span>{error}</span>
          </motion.div>
        )}

        {success && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-4 bg-green-500/20 border-2 border-green-500/50 rounded-lg flex items-center space-x-2 text-green-300"
          >
            <span>{success}</span>
          </motion.div>
        )}

        {/* Save Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex justify-end space-x-4"
        >
          <motion.button
            onClick={() => router.back()}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-ghost"
            disabled={saving}
          >
            Cancel
          </motion.button>
          
          <motion.button
            onClick={handleSave}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            disabled={saving}
            className="btn-primary flex items-center space-x-2"
          >
            {saving ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Saving...</span>
              </>
            ) : (
              <>
                <Save className="w-5 h-5" />
                <span>Save Profile</span>
              </>
            )}
          </motion.button>
        </motion.div>
      </div>
    </PageTemplate>
  )
}

