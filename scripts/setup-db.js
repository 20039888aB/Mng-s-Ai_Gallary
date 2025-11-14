// Quick script to help set up database connection
// Run: node scripts/setup-db.js

const fs = require('fs')
const path = require('path')

const dbName = 'Ai_Gallary'
const dbUser = 'postgres'

console.log('📝 Database Connection Setup')
console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')
console.log('')
console.log('Your database configuration:')
console.log(`  Database: ${dbName}`)
console.log(`  User: ${dbUser}`)
console.log('')
console.log('Add this to your .env.local file:')
console.log('')
console.log(`DATABASE_URL=postgresql://${dbUser}:YOUR_PASSWORD@localhost:5432/${dbName}`)
console.log('')
console.log('Replace YOUR_PASSWORD with your PostgreSQL password')
console.log('')
console.log('Example:')
console.log(`DATABASE_URL=postgresql://${dbUser}:mypassword123@localhost:5432/${dbName}`)
console.log('')
console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')

