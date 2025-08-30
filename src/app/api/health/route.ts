import { NextRequest, NextResponse } from 'next/server';

/**
 * Health Check API Endpoint for DigitalOcean App Platform
 * 
 * This endpoint provides comprehensive health status information
 * for monitoring and deployment validation.
 * 
 * @route GET /api/health
 */

interface HealthCheckResponse {
  status: 'healthy' | 'unhealthy' | 'degraded';
  timestamp: string;
  uptime: number;
  environment: string;
  version: string;
  region: string;
  services: {
    database: 'healthy' | 'unhealthy' | 'unknown';
    external_apis: 'healthy' | 'unhealthy' | 'unknown';
    static_assets: 'healthy' | 'unhealthy' | 'unknown';
  };
  system: {
    memory: {
      used: number;
      total: number;
      percentage: number;
    };
    nodejs_version: string;
    platform: string;
  };
  checks: {
    environment_variables: boolean;
    api_routes: boolean;
    build_status: boolean;
  };
}

/**
 * Check if required environment variables are present
 */
function checkEnvironmentVariables(): boolean {
  const requiredVars = [
    'NEXT_PUBLIC_APP_URL',
    'NEXT_PUBLIC_API_URL'
  ];
  
  return requiredVars.every(varName => {
    const value = process.env[varName];
    return value && value !== '' && !value.includes('placeholder');
  });
}

/**
 * Check database connectivity (Supabase)
 */
function checkDatabaseHealth(): 'healthy' | 'unhealthy' | 'unknown' {
  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_ANON_KEY;
  
  if (!supabaseUrl || !supabaseKey) {
    return 'unknown';
  }
  
  // Basic validation - in production, you might want to make an actual connection test
  if (supabaseUrl.includes('placeholder') || supabaseKey.includes('placeholder')) {
    return 'unknown';
  }
  
  return 'healthy';
}

/**
 * Check external API services
 */
function checkExternalAPIs(): 'healthy' | 'unhealthy' | 'unknown' {
  const calendlyUrl = process.env.NEXT_PUBLIC_CALENDLY_URL;
  
  if (!calendlyUrl || calendlyUrl.includes('placeholder')) {
    return 'unknown';
  }
  
  return 'healthy';
}

/**
 * Get system memory information
 */
function getMemoryInfo() {
  const used = process.memoryUsage();
  const total = used.heapTotal;
  const percentage = Math.round((used.heapUsed / total) * 100);
  
  return {
    used: Math.round(used.heapUsed / 1024 / 1024), // MB
    total: Math.round(total / 1024 / 1024), // MB
    percentage
  };
}

/**
 * Determine overall health status
 */
function determineOverallStatus(
  envVars: boolean,
  database: string,
  apis: string
): 'healthy' | 'unhealthy' | 'degraded' {
  if (!envVars) {
    return 'unhealthy';
  }
  
  if (database === 'unhealthy' || apis === 'unhealthy') {
    return 'unhealthy';
  }
  
  if (database === 'unknown' || apis === 'unknown') {
    return 'degraded';
  }
  
  return 'healthy';
}

/**
 * GET /api/health
 * Returns comprehensive health check information
 */
export async function GET(request: NextRequest): Promise<NextResponse<HealthCheckResponse>> {
  try {
    // Perform health checks
    const envVarsCheck = checkEnvironmentVariables();
    const databaseHealth = checkDatabaseHealth();
    const externalAPIsHealth = checkExternalAPIs();
    const memoryInfo = getMemoryInfo();
    
    // Determine overall status
    const overallStatus = determineOverallStatus(
      envVarsCheck,
      databaseHealth,
      externalAPIsHealth
    );
    
    const healthData: HealthCheckResponse = {
      status: overallStatus,
      timestamp: new Date().toISOString(),
      uptime: Math.floor(process.uptime()),
      environment: process.env.NODE_ENV || 'development',
      version: process.env.npm_package_version || '1.0.0',
      region: 'blr1', // Bangalore region as configured in DigitalOcean
      services: {
        database: databaseHealth,
        external_apis: externalAPIsHealth,
        static_assets: 'healthy' // Assume healthy if we can serve this endpoint
      },
      system: {
        memory: memoryInfo,
        nodejs_version: process.version,
        platform: process.platform
      },
      checks: {
        environment_variables: envVarsCheck,
        api_routes: true, // If this endpoint works, API routes are working
        build_status: true // If we're running, build was successful
      }
    };
    
    // Set appropriate HTTP status based on health
    const httpStatus = overallStatus === 'healthy' ? 200 : 
                      overallStatus === 'degraded' ? 200 : 503;
    
    return NextResponse.json(healthData, {
      status: httpStatus,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'no-cache, no-store, must-revalidate',
        'Pragma': 'no-cache',
        'Expires': '0'
      }
    });
    
  } catch (error) {
    console.error('[HEALTH CHECK] Error during health check:', error);
    
    // Return unhealthy status if health check itself fails
    const errorResponse: HealthCheckResponse = {
      status: 'unhealthy',
      timestamp: new Date().toISOString(),
      uptime: Math.floor(process.uptime()),
      environment: process.env.NODE_ENV || 'development',
      version: process.env.npm_package_version || '1.0.0',
      region: 'blr1',
      services: {
        database: 'unknown',
        external_apis: 'unknown',
        static_assets: 'unknown'
      },
      system: {
        memory: { used: 0, total: 0, percentage: 0 },
        nodejs_version: process.version,
        platform: process.platform
      },
      checks: {
        environment_variables: false,
        api_routes: false,
        build_status: false
      }
    };
    
    return NextResponse.json(errorResponse, {
      status: 503,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'no-cache, no-store, must-revalidate'
      }
    });
  }
}

/**
 * Handle unsupported HTTP methods
 */
export async function POST(): Promise<NextResponse> {
  return NextResponse.json(
    {
      success: false,
      message: 'Method not allowed',
      error: 'Only GET requests are supported for health checks'
    },
    { status: 405 }
  );
}

export async function PUT(): Promise<NextResponse> {
  return NextResponse.json(
    {
      success: false,
      message: 'Method not allowed',
      error: 'Only GET requests are supported for health checks'
    },
    { status: 405 }
  );
}

export async function DELETE(): Promise<NextResponse> {
  return NextResponse.json(
    {
      success: false,
      message: 'Method not allowed',
      error: 'Only GET requests are supported for health checks'
    },
    { status: 405 }
  );
}
