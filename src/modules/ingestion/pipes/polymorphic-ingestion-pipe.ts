import { ArgumentMetadata, BadRequestException, Injectable, PipeTransform } from "@nestjs/common";
import { IngestionDataDto } from "../dto/ingestion-data.dto";
import { validate } from "class-validator";
import { MeterTelemetryDto } from "../dto/meter-telemetry.dto";
import { plainToInstance } from "class-transformer";
import { VehicleTelemetryDto } from "../dto/vehicle-telemetry.dto";

@Injectable()
export class PolymorphicIngestionPipe implements PipeTransform{

    async transform(value: any, metadata: ArgumentMetadata): Promise<IngestionDataDto>{
        if(!value || typeof value != 'object'){
            throw new BadRequestException('Invalid payload')
        }
            
        if(value.meterId != undefined){
            const dto = plainToInstance(MeterTelemetryDto, value);
            const error = await validate(dto);

            if(error.length > 0){
                throw new BadRequestException("Invalid Meter Payload");
            }
            console.log('Received meter');
            return { type: 'meter', data:dto };
        }

        else if(value.vehicleId != undefined){
            const dto = plainToInstance(VehicleTelemetryDto, value);
            const error = await validate(dto);
            console.log(error);
            if(error.length > 0){
                throw new BadRequestException("Invalid Vehicle Payload");
            }
            console.log('Received vehicle');
            return { type: 'vehicle', data:dto };
        }

        throw new BadRequestException("Inavlid telemetry type");
    }   
}