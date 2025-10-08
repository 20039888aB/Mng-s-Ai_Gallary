import NextAuth from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'
import dbConnect from '../../../../lib/dbConnect'
import User from '../../../../models/User'

const handler = NextAuth({
  providers: [
    CredentialsProvider({
      name: 'credentials',
      credentials: {
        username: { label: 'Username', type: 'text', placeholder: 'Enter your username' },
        password: { label: 'Password', type: 'password', placeholder: 'Enter your password' },
      },
      async authorize(credentials, req) {
        try {
          await dbConnect()

          if (!credentials?.username || !credentials?.password) {
            throw new Error('Username and password are required')
          }

          // Find user by username or email
          const user = await User.findOne({
            $or: [
              { username: credentials.username },
              { email: credentials.username }
            ]
          })

          if (!user) {
            throw new Error('No user found with this username or email')
          }

          if (!user.isActive) {
            throw new Error('Your account has been deactivated')
          }

          const isPasswordCorrect = await user.comparePassword(credentials.password)
          
          if (!isPasswordCorrect) {
            throw new Error('Invalid password')
          }

          // Update last login
          user.lastLogin = new Date()
          await user.save()

          return {
            id: user._id.toString(),
            username: user.username,
            email: user.email,
            role: user.role,
            avatar: user.avatar,
          }
        } catch (error) {
          console.error('Auth error:', error)
          throw new Error(error.message || 'Authentication failed')
        }
      },
    }),
  ],
  session: {
    strategy: 'jwt',
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },
  jwt: {
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },
  secret: process.env.NEXTAUTH_SECRET,
  pages: {
    signIn: '/login',
    error: '/login',
  },
  callbacks: {
    async jwt({ token, user, account, profile, isNewUser }) {
      if (user) {
        token.id = user.id
        token.username = user.username
        token.role = user.role
        token.avatar = user.avatar
      }
      return token
    },
    async session({ session, token }) {
      if (token) {
        session.user.id = token.id
        session.user.username = token.username
        session.user.role = token.role
        session.user.avatar = token.avatar
      }
      return session
    },
    async redirect({ url, baseUrl }) {
      // Allows relative callback URLs
      if (url.startsWith('/')) return `${baseUrl}${url}`
      // Allows callback URLs on the same origin
      if (new URL(url).origin === baseUrl) return url
      return baseUrl
    },
  },
  events: {
    async signIn({ user, account, profile, isNewUser }) {
      console.log(`User ${user.username} signed in`)
    },
    async signOut({ token }) {
      console.log(`User signed out`)
    },
  },
  debug: process.env.NODE_ENV === 'development',
})

export { handler as GET, handler as POST }