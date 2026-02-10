import { Body, Controller, Post } from '@nestjs/common';
import { IngestionDataDto } from './dto/ingestion-data.dto';
import { PolymorphicIngestionPipe } from './pipes/polymorphic-ingestion-pipe';
import { IngestionService } from './ingestion.service';
import { MeterTelemetryDto } from './dto/meter-telemetry.dto';
import { VehicleTelemetryDto } from './dto/vehicle-telemetry.dto';

@Controller('ingestion')
export class IngestionController {

    constructor(private readonly ingestionService: IngestionService){}

    @Post()
    async ingest(@Body(PolymorphicIngestionPipe) payload: IngestionDataDto ){
        
        if(payload.type == 'vehicle') {
            return this.ingestionService.ingestVehicle(payload.data as VehicleTelemetryDto);
        }
        else {
            return this.ingestionService.ingestMeter(payload.data as MeterTelemetryDto);
        }

    }
}
