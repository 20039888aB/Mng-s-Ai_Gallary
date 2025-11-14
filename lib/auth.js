import NextAuth from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'
import dbConnect from './dbConnect'
import User from './user'

export const authOptions = {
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
          const user = await User.findByUsernameOrEmail(credentials.username)

          if (!user) {
            throw new Error('No user found with this username or email')
          }

          if (!user.is_active) {
            throw new Error('Your account has been deactivated')
          }

          // ONLY ADMIN USERS CAN LOGIN - This is a personal portfolio
          if (user.role !== 'admin') {
            throw new Error('Access denied. This is a personal portfolio accessible only by the admin.')
          }

          const isPasswordCorrect = await User.comparePassword(credentials.password, user.password)
          
          if (!isPasswordCorrect) {
            throw new Error('Invalid password')
          }

          // Update last login
          await User.updateLastLogin(user.id)

          return {
            id: user.id.toString(),
            username: user.username,
            email: user.email,
            role: user.role,
            avatar: user.avatar,
            nickname: user.nickname,
            bio: user.bio,
            description: user.description,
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
    async jwt({ token, user, account, profile, isNewUser, trigger, session }) {
      // If session is updated (e.g., profile changed), refresh token data
      if (trigger === 'update' && session) {
        if (session.avatar) token.avatar = session.avatar
        if (session.nickname !== undefined) token.nickname = session.nickname
        if (session.bio !== undefined) token.bio = session.bio
        if (session.description !== undefined) token.description = session.description
      }
      
      if (user) {
        token.id = user.id
        token.username = user.username
        token.role = user.role
        token.avatar = user.avatar
        token.nickname = user.nickname
        token.bio = user.bio
        token.description = user.description
      }
      return token
    },
    async session({ session, token, trigger, newSession }) {
      if (token) {
        session.user.id = token.id
        session.user.username = token.username
        session.user.role = token.role
        session.user.avatar = token.avatar
        session.user.nickname = token.nickname
        session.user.bio = token.bio
        session.user.description = token.description
      }
      
      // If session is updated, use new session data
      if (trigger === 'update' && newSession) {
        if (newSession.avatar) session.user.avatar = newSession.avatar
        if (newSession.nickname !== undefined) session.user.nickname = newSession.nickname
        if (newSession.bio !== undefined) session.user.bio = newSession.bio
        if (newSession.description !== undefined) session.user.description = newSession.description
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
}

export default NextAuth(authOptions)

