import { NextRequest, NextResponse } from 'next/server'

interface CallbackRequestBody {
  name: string
  email: string
  phone: string
}

interface ApiResponse {
  success: boolean
  message: string
  data?: any
  error?: string
}

// Email validation regex
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// Phone validation (basic - accepts various formats)
const PHONE_REGEX = /^[\+]?[1-9][\d]{0,15}$/

function validateEmail(email: string): boolean {
  return EMAIL_REGEX.test(email.trim())
}

function validatePhone(phone: string): boolean {
  // Remove all non-digit characters except +
  const cleanPhone = phone.replace(/[^\d+]/g, '')
  return PHONE_REGEX.test(cleanPhone) && cleanPhone.length >= 10
}

function sanitizeInput(input: string): string {
  return input.trim().substring(0, 255) // Basic sanitization and length limit
}

async function logCallbackRequest(data: CallbackRequestBody): Promise<void> {
  // In production, this would:
  // 1. Send email notification to sales team
  // 2. Add lead to CRM (Salesforce, HubSpot, etc.)
  // 3. Send confirmation email to user
  // 4. Log to analytics/tracking systems

  const timestamp = new Date().toISOString()
  
  console.log('📞 NEW CALLBACK REQUEST', {
    timestamp,
    name: data.name,
    email: data.email,
    phone: data.phone,
    source: 'website_callback_form',
    ip: 'client_ip_would_be_logged_here'
  })

  // Simulate async operations that would happen in production
  await new Promise(resolve => setTimeout(resolve, 100))
  
  // TODO: Replace with actual integrations
  // await sendEmailToSalesTeam(data)
  // await addToCRM(data)
  // await sendConfirmationEmail(data)
}

export async function POST(request: NextRequest): Promise<NextResponse<ApiResponse>> {
  try {
    // Check Content-Type
    const contentType = request.headers.get('content-type')
    if (!contentType || !contentType.includes('application/json')) {
      return NextResponse.json(
        {
          success: false,
          message: 'Content-Type must be application/json',
          error: 'INVALID_CONTENT_TYPE'
        },
        { status: 400 }
      )
    }

    // Parse request body
    let body: CallbackRequestBody
    try {
      body = await request.json()
    } catch (error) {
      return NextResponse.json(
        {
          success: false,
          message: 'Invalid JSON in request body',
          error: 'MALFORMED_JSON'
        },
        { status: 400 }
      )
    }

    // Validate required fields
    if (!body.name || !body.email || !body.phone) {
      return NextResponse.json(
        {
          success: false,
          message: 'Missing required fields: name, email, and phone are required',
          error: 'MISSING_REQUIRED_FIELDS'
        },
        { status: 400 }
      )
    }

    // Sanitize inputs
    const sanitizedData: CallbackRequestBody = {
      name: sanitizeInput(body.name),
      email: sanitizeInput(body.email.toLowerCase()),
      phone: sanitizeInput(body.phone)
    }

    // Validate field formats
    const validationErrors: string[] = []

    if (sanitizedData.name.length < 2) {
      validationErrors.push('Name must be at least 2 characters long')
    }

    if (!validateEmail(sanitizedData.email)) {
      validationErrors.push('Please provide a valid email address')
    }

    if (!validatePhone(sanitizedData.phone)) {
      validationErrors.push('Please provide a valid phone number')
    }

    if (validationErrors.length > 0) {
      return NextResponse.json(
        {
          success: false,
          message: 'Validation failed',
          error: 'VALIDATION_ERROR',
          data: { errors: validationErrors }
        },
        { status: 400 }
      )
    }

    // Process the callback request
    await logCallbackRequest(sanitizedData)

    // Return success response
    return NextResponse.json(
      {
        success: true,
        message: 'Callback request received successfully. Our team will contact you within 24 hours.',
        data: {
          requestId: `req_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
          estimatedCallbackTime: '24 hours'
        }
      },
      { status: 200 }
    )

  } catch (error) {
    // Log error for debugging
    console.error('❌ Callback API Error:', error)

    // Return generic error response (don't expose internal errors)
    return NextResponse.json(
      {
        success: false,
        message: 'An internal server error occurred. Please try again later.',
        error: 'INTERNAL_SERVER_ERROR'
      },
      { status: 500 }
    )
  }
}

// Handle unsupported HTTP methods
export async function GET(): Promise<NextResponse<ApiResponse>> {
  return NextResponse.json(
    {
      success: false,
      message: 'Method not allowed. Only POST requests are supported.',
      error: 'METHOD_NOT_ALLOWED'
    },
    { status: 405 }
  )
}

export async function PUT(): Promise<NextResponse<ApiResponse>> {
  return NextResponse.json(
    {
      success: false,
      message: 'Method not allowed. Only POST requests are supported.',
      error: 'METHOD_NOT_ALLOWED'
    },
    { status: 405 }
  )
}

export async function DELETE(): Promise<NextResponse<ApiResponse>> {
  return NextResponse.json(
    {
      success: false,
      message: 'Method not allowed. Only POST requests are supported.',
      error: 'METHOD_NOT_ALLOWED'
    },
    { status: 405 }
  )
}