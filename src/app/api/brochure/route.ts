import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'

// Input validation schema
const brochureRequestSchema = z.object({
  email: z.string().email('Please enter a valid email address').trim().toLowerCase(),
})

// Rate limiting storage (in production, use Redis or database)
const rateLimitStore = new Map<string, { count: number; resetTime: number }>()

// Rate limiting configuration
const RATE_LIMIT = {
  maxRequests: 5,
  windowMs: 15 * 60 * 1000, // 15 minutes
}

function getRateLimitKey(ip: string, email: string): string {
  return `${ip}:${email}`
}

function checkRateLimit(key: string): { allowed: boolean; remaining: number; resetTime: number } {
  const now = Date.now()
  const record = rateLimitStore.get(key)

  if (!record || now > record.resetTime) {
    // Reset or create new record
    rateLimitStore.set(key, {
      count: 1,
      resetTime: now + RATE_LIMIT.windowMs,
    })
    return {
      allowed: true,
      remaining: RATE_LIMIT.maxRequests - 1,
      resetTime: now + RATE_LIMIT.windowMs,
    }
  }

  if (record.count >= RATE_LIMIT.maxRequests) {
    return {
      allowed: false,
      remaining: 0,
      resetTime: record.resetTime,
    }
  }

  // Increment count
  record.count += 1
  rateLimitStore.set(key, record)

  return {
    allowed: true,
    remaining: RATE_LIMIT.maxRequests - record.count,
    resetTime: record.resetTime,
  }
}

function getClientIP(request: NextRequest): string {
  const forwarded = request.headers.get('x-forwarded-for')
  const realIP = request.headers.get('x-real-ip')
  
  if (forwarded) {
    return forwarded.split(',')[0].trim()
  }
  if (realIP) {
    return realIP
  }
  return 'unknown'
}

function sanitizeEmail(email: string): string {
  // Remove any potentially dangerous characters and normalize
  return email
    .trim()
    .toLowerCase()
    .replace(/[<>;"'&]/g, '') // Remove potentially dangerous characters
    .substring(0, 254) // Email max length per RFC
}

async function simulateCRMLogging(email: string, ip: string): Promise<void> {
  // Simulate CRM/email service integration
  console.log(`[BROCHURE REQUEST] ${new Date().toISOString()}`)
  console.log(`Email: ${email}`)
  console.log(`IP: ${ip}`)
  console.log(`User-Agent: Brochure Download Request`)
  
  // In production, this would be replaced with actual integrations:
  // - CRM API call (HubSpot, Salesforce, etc.)
  // - Email service (SendGrid, Mailchimp, etc.)
  // - Analytics tracking (Google Analytics, Mixpanel, etc.)
  
  // Simulate async operation
  await new Promise(resolve => setTimeout(resolve, 100))
}

export async function POST(request: NextRequest) {
  try {
    // Get client IP for rate limiting
    const clientIP = getClientIP(request)
    
    // Parse and validate request body
    let body
    try {
      body = await request.json()
    } catch (error) {
      console.error('[BROCHURE API] Invalid JSON:', error)
      return NextResponse.json(
        {
          success: false,
          message: 'Invalid request format',
          error: 'Request body must be valid JSON',
        },
        { status: 400 }
      )
    }

    // Validate input schema
    const validation = brochureRequestSchema.safeParse(body)
    if (!validation.success) {
      const errorMessages = validation.error.errors.map(err => err.message)
      console.error('[BROCHURE API] Validation failed:', errorMessages)
      
      return NextResponse.json(
        {
          success: false,
          message: 'Invalid input data',
          error: errorMessages.join(', '),
        },
        { status: 400 }
      )
    }

    const { email } = validation.data
    const sanitizedEmail = sanitizeEmail(email)

    // Check rate limiting
    const rateLimitKey = getRateLimitKey(clientIP, sanitizedEmail)
    const rateLimit = checkRateLimit(rateLimitKey)

    if (!rateLimit.allowed) {
      const resetTime = new Date(rateLimit.resetTime).toISOString()
      console.warn(`[BROCHURE API] Rate limit exceeded for ${clientIP}:${sanitizedEmail}`)
      
      return NextResponse.json(
        {
          success: false,
          message: 'Too many requests. Please try again later.',
          error: `Rate limit exceeded. Try again after ${resetTime}`,
        },
        { 
          status: 429,
          headers: {
            'X-RateLimit-Limit': RATE_LIMIT.maxRequests.toString(),
            'X-RateLimit-Remaining': '0',
            'X-RateLimit-Reset': Math.floor(rateLimit.resetTime / 1000).toString(),
          },
        }
      )
    }

    // Log the brochure request (simulate CRM integration)
    try {
      await simulateCRMLogging(sanitizedEmail, clientIP)
    } catch (error) {
      console.error('[BROCHURE API] CRM logging failed:', error)
      // Continue processing even if logging fails
    }

    // Generate download URL and expiration
    const downloadUrl = '/brochures/zergo-product-guide.pdf'
    const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString() // 24 hours

    console.log(`[BROCHURE API] Success: ${sanitizedEmail} - ${downloadUrl}`)

    // Return success response
    return NextResponse.json(
      {
        success: true,
        message: 'Brochure request processed successfully',
        data: {
          downloadUrl,
          expiresAt,
        },
      },
      {
        status: 200,
        headers: {
          'X-RateLimit-Limit': RATE_LIMIT.maxRequests.toString(),
          'X-RateLimit-Remaining': rateLimit.remaining.toString(),
          'X-RateLimit-Reset': Math.floor(rateLimit.resetTime / 1000).toString(),
        },
      }
    )

  } catch (error) {
    console.error('[BROCHURE API] Unexpected error:', error)
    
    return NextResponse.json(
      {
        success: false,
        message: 'An unexpected error occurred',
        error: 'Internal server error',
      },
      { status: 500 }
    )
  }
}

// Handle unsupported HTTP methods
export async function GET() {
  return NextResponse.json(
    {
      success: false,
      message: 'Method not allowed',
      error: 'Only POST requests are supported',
    },
    { status: 405 }
  )
}

export async function PUT() {
  return NextResponse.json(
    {
      success: false,
      message: 'Method not allowed',
      error: 'Only POST requests are supported',
    },
    { status: 405 }
  )
}

export async function DELETE() {
  return NextResponse.json(
    {
      success: false,
      message: 'Method not allowed',
      error: 'Only POST requests are supported',
    },
    { status: 405 }
  )
}

export async function PATCH() {
  return NextResponse.json(
    {
      success: false,
      message: 'Method not allowed',
      error: 'Only POST requests are supported',
    },
    { status: 405 }
  )
}