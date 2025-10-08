import mongoose from 'mongoose'

const PhotoSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Title is required'],
    trim: true,
    maxlength: [100, 'Title cannot exceed 100 characters'],
  },
  description: {
    type: String,
    trim: true,
    maxlength: [500, 'Description cannot exceed 500 characters'],
  },
  imageUrl: {
    type: String,
    required: [true, 'Image URL is required'],
  },
  publicId: {
    type: String,
    required: [true, 'Cloudinary public ID is required'],
  },
  thumbnailUrl: {
    type: String,
  },
  tags: [{
    type: String,
    trim: true,
    lowercase: true,
  }],
  location: {
    type: String,
    trim: true,
  },
  camera: {
    make: String,
    model: String,
    lens: String,
    settings: {
      aperture: String,
      shutter: String,
      iso: String,
      focalLength: String,
    },
  },
  dimensions: {
    width: Number,
    height: Number,
  },
  fileSize: {
    type: Number, // in bytes
  },
  format: {
    type: String,
    enum: ['jpg', 'jpeg', 'png', 'webp', 'gif', 'bmp', 'tiff'],
  },
  uploadedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  isPublic: {
    type: Boolean,
    default: true,
  },
  isFeatured: {
    type: Boolean,
    default: false,
  },
  views: {
    type: Number,
    default: 0,
  },
  likes: {
    type: Number,
    default: 0,
  },
  downloadCount: {
    type: Number,
    default: 0,
  },
  dateOriginal: {
    type: Date, // When the photo was taken
  },
  dateUploaded: {
    type: Date,
    default: Date.now,
  },
  lastModified: {
    type: Date,
    default: Date.now,
  },
  metadata: {
    type: mongoose.Schema.Types.Mixed, // For storing EXIF data
    default: {},
  },
  colors: {
    dominant: [String], // Array of dominant colors
    palette: [String],  // Color palette extracted from image
  },
  folder: {
    type: String,
    default: 'felix-gallery',
  },
  order: {
    type: Number,
    default: 0, // For custom ordering in galleries
  },
  status: {
    type: String,
    enum: ['active', 'archived', 'deleted'],
    default: 'active',
  },
})

// Pre-save middleware to update lastModified
PhotoSchema.pre('save', function(next) {
  if (this.isModified() && !this.isModified('views') && !this.isModified('likes') && !this.isModified('downloadCount')) {
    this.lastModified = Date.now()
  }
  next()
})

// Virtual for formatted file size
PhotoSchema.virtual('formattedFileSize').get(function() {
  if (!this.fileSize) return 'Unknown'
  
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  if (this.fileSize === 0) return '0 Bytes'
  
  const i = Math.floor(Math.log(this.fileSize) / Math.log(1024))
  return Math.round(this.fileSize / Math.pow(1024, i) * 100) / 100 + ' ' + sizes[i]
})

// Virtual for aspect ratio
PhotoSchema.virtual('aspectRatio').get(function() {
  if (!this.dimensions || !this.dimensions.width || !this.dimensions.height) return null
  return this.dimensions.width / this.dimensions.height
})

// Instance method to increment views
PhotoSchema.methods.incrementViews = async function() {
  this.views += 1
  return this.save({ validateBeforeSave: false })
}

// Instance method to increment likes
PhotoSchema.methods.toggleLike = async function() {
  this.likes += 1
  return this.save({ validateBeforeSave: false })
}

// Instance method to increment downloads
PhotoSchema.methods.incrementDownloads = async function() {
  this.downloadCount += 1
  return this.save({ validateBeforeSave: false })
}

// Static method to get featured photos
PhotoSchema.statics.getFeatured = function(limit = 10) {
  return this.find({ isFeatured: true, status: 'active' })
    .sort({ dateUploaded: -1 })
    .limit(limit)
    .populate('uploadedBy', 'username avatar')
}

// Static method to get recent photos
PhotoSchema.statics.getRecent = function(limit = 20) {
  return this.find({ status: 'active', isPublic: true })
    .sort({ dateUploaded: -1 })
    .limit(limit)
    .populate('uploadedBy', 'username avatar')
}

// Static method for search
PhotoSchema.statics.search = function(query, options = {}) {
  const { limit = 20, skip = 0, sortBy = 'dateUploaded', sortOrder = -1 } = options
  
  const searchRegex = new RegExp(query, 'i')
  
  return this.find({
    status: 'active',
    isPublic: true,
    $or: [
      { title: searchRegex },
      { description: searchRegex },
      { tags: { $in: [searchRegex] } },
      { location: searchRegex },
    ],
  })
    .sort({ [sortBy]: sortOrder })
    .skip(skip)
    .limit(limit)
    .populate('uploadedBy', 'username avatar')
}

// Indexes for better performance
PhotoSchema.index({ dateUploaded: -1 })
PhotoSchema.index({ isFeatured: 1, status: 1 })
PhotoSchema.index({ status: 1, isPublic: 1 })
PhotoSchema.index({ uploadedBy: 1 })
PhotoSchema.index({ tags: 1 })
PhotoSchema.index({ title: 'text', description: 'text', tags: 'text' })

// Ensure virtual fields are included in JSON output
PhotoSchema.set('toJSON', { virtuals: true })
PhotoSchema.set('toObject', { virtuals: true })

export default mongoose.models.Photo || mongoose.model('Photo', PhotoSchema)