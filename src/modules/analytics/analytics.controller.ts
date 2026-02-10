import { Controller, Get, Param } from '@nestjs/common';
import { AnalyticsService } from './analytics.service';
import { PerformanceResponseDto } from './dto/performance-analysis.dto';

@Controller('v1/analytics')
export class AnalyticsController {

    constructor( private readonly analyticService: AnalyticsService){}

    @Get('performance/:vehicleId')
    async getPerformance(@Param('vehicleId') vehicleId : string): Promise<PerformanceResponseDto>{    
        return this.analyticService.performanceAnalyis(vehicleId);
    }
}
