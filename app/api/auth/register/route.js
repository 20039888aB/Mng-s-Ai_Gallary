import { NextResponse } from 'next/server'

// Registration is completely disabled - this is a personal portfolio
// Only the admin account created via script can access the site
export async function POST(request) {
  return NextResponse.json(
    { 
      success: false, 
      message: 'Registration is disabled. This is a personal portfolio accessible only by the admin.' 
    },
    { status: 403 }
  )
}
