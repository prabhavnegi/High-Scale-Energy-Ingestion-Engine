import { Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { PerformanceResponseDto } from './dto/performance-analysis.dto';
import { DataSource } from 'typeorm';

@Injectable()
export class AnalyticsService {

    constructor( private readonly dataSource: DataSource){}

    async performanceAnalyis(vehicleId: string): Promise<PerformanceResponseDto> {

        const twentyFourHoursAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);
        const now = new Date();

        const vehicleNumber = vehicleId.split('-')[1];
        const meterId = `METER-${vehicleNumber}`;

        try {
            const result = await this.dataSource.query(
                `
                    with vehicle_data as (
                        SELECT
                        vehicle_id,
                        SUM(kwh_delivered_dc) as total_dc,
                        AVG(battery_temp) as avg_temp
                        FROM vehicle_telemetry_history
                        WHERE vehicle_id = $1 
                        AND timestamp >= $2
                        AND timestamp <= $3
                        GROUP BY vehicle_id
                    ),
                    meter_data AS (
                        SELECT 
                        SUM(kwh_consumed_ac) as total_ac
                        FROM meter_telemetry_history
                        WHERE meter_id = $4
                        AND timestamp >= $2
                        AND timestamp <= $3
                    )
                    SELECT 
                    $1 as vehicle_id,
                    COALESCE(meter_data.total_ac, 0) as total_ac_consumed,
                    COALESCE(vehicle_data.total_dc, 0) as total_dc_delivered,
                    CASE 
                    WHEN meter_data.total_ac > 0 
                    THEN ROUND((vehicle_data.total_dc / meter_data.total_ac) * 100, 2)
                    ELSE 0
                    END as efficiency_ratio,
                    COALESCE(ROUND(vehicle_data.avg_temp, 2), 0) as avg_battery_temp
                    FROM vehicle_data
                    CROSS JOIN meter_data
                `,[vehicleId, twentyFourHoursAgo, now, meterId]
                
            );

            if (!result || result.length === 0 || result[0].data_points === 0) {
                throw new NotFoundException('No Data found');
            }

            return {
                vehicleId: result[0].vehicle_id,
                totalAcConsumed: parseFloat(result[0].total_ac_consumed),
                totalDcDelivered: parseFloat(result[0].total_dc_delivered),
                efficiencyRatio: parseFloat(result[0].efficiency_ratio),
                avgBatteryTemp: parseFloat(result[0].avg_battery_temp)
            };
        }
        catch(error) {
            console.log(error);
            throw new InternalServerErrorException(error);
        }  
    }
}
