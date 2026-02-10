import { BadRequestException, Injectable, InternalServerErrorException } from '@nestjs/common';
import { MeterTelemetryDto } from './dto/meter-telemetry.dto';
import { VehicleTelemetryDto } from './dto/vehicle-telemetry.dto';
import { DataSource } from 'typeorm';
import { CurrentMeterStatus } from 'src/entities/current-meter-status.entity';
import { CurrentVehicleStatus } from 'src/entities/current-vehicle-status.entity';
import { VehicleTelemetryHistory } from 'src/entities/vehicle-telemetry-history.entity';
import { MeterTelemetryHistory } from 'src/entities/meter-telemetry-history.entity';

@Injectable()
export class IngestionService{

    constructor(
        private readonly dataSource: DataSource
    ){}

    async ingestMeter( dto: MeterTelemetryDto){

        console.log("Prcoessing meter telemetry");

        try {
            await this.dataSource.transaction(async (manager)=> {

                await manager.createQueryBuilder().insert().into(CurrentMeterStatus)
                    .values({meterId: dto.meterId, kwhConsumedAc: dto.kwhConsumedAc, voltage: dto.voltage, lastUpdateTimestamp: dto.timestamp})
                    .orUpdate(['kwh_consumed_ac', 'voltage', 'last_update_timestamp'], ['meter_id'])
                    .execute();

                await manager
                    .createQueryBuilder().insert().into(MeterTelemetryHistory)
                    .values({meterId: dto.meterId, kwhConsumedAc: dto.kwhConsumedAc, voltage: dto.voltage, timestamp: dto.timestamp})
                    .execute();
            })
            return {success: true};
        }
        catch(error) {
            console.log(error);
            throw new InternalServerErrorException(error);
        }
        
    }

    async ingestVehicle( dto: VehicleTelemetryDto){

        console.log("Prcoessing vehicle telemetry");

        try {
            await this.dataSource.transaction(async (manager) => {

                await manager.createQueryBuilder().insert().into(CurrentVehicleStatus)
                    .values({vehicleId: dto.vehicleId, soc: dto.soc, kwhDeliveredDc: dto.kwhDeliveredDc, batterTemp: dto.batteryTemp, lastUpdateTimestamp: dto.timestamp})
                    .orUpdate(['kwh_delivered_dc', 'soc', 'battery_temp', 'last_update_timestamp'], ['vehicle_id'])
                    .execute();

                await manager.createQueryBuilder().insert().into(VehicleTelemetryHistory)
                    .values({vehicleId: dto.vehicleId, soc: dto.soc, kwhDeliveredDc: dto.kwhDeliveredDc, batteryTemp: dto.batteryTemp, timeStamp: dto.timestamp})
                    .execute();
            })
            return {success: true};
        }
        catch(error) {
            console.log(error);
            throw new InternalServerErrorException(error);
        }       
       
    }
}
