import { Controller, Get } from '@nestjs/common';
import { ApiOperation } from '@nestjs/swagger';
import { ApiResponse } from '@nestjs/swagger/dist/decorators/api-response.decorator';

@Controller('health')
export class HealthController {

    @Get()
    @ApiOperation({ summary: 'Check the health of the application' })
    @ApiResponse({ status: 200, description: 'The application is healthy' })
    @ApiResponse({ status: 503, description: 'The application is not healthy' })
    checkHealth(): { status: string } {
        return { status: 'healthy' };
    }
}
