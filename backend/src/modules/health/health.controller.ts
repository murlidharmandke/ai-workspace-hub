import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiResponse } from '@nestjs/swagger';

@Controller({
    path: 'health',
    version: '1',
})
export class HealthController {

    @Get()
    @ApiOperation({ summary: 'Check the health of the application' })
    @ApiResponse({ status: 200, description: 'The application is healthy' })
    @ApiResponse({ status: 503, description: 'The application is not healthy' })
    checkHealth(): { status: string } {
        return { status: 'healthy' };
    }
}
