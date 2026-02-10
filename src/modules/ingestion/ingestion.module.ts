import { Module } from '@nestjs/common';
import { IngestionController } from './ingestion.controller';
import { IngestionService } from './ingestion.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CurrentMeterStatus } from 'src/entities/current-meter-status.entity';
import { CurrentVehicleStatus } from 'src/entities/current-vehicle-status.entity';
import { MeterTelemetryHistory } from 'src/entities/meter-telemetry-history.entity';
import { VehicleTelemetryHistory } from 'src/entities/vehicle-telemetry-history.entity';

@Module({
  imports: [TypeOrmModule.forFeature([CurrentMeterStatus, CurrentVehicleStatus, MeterTelemetryHistory, VehicleTelemetryHistory])],
  controllers: [IngestionController],
  providers: [IngestionService]
})
export class IngestionModule {}
