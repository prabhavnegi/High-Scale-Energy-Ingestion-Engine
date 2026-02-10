import { IsNumber, IsString, Min, Max, IsDateString, Length} from "class-validator";

export class VehicleTelemetryDto{

    @IsString()
    @Length(1,)
    vehicleId: string;

    @IsNumber()
    @Min(0)
    @Max(100)
    soc: number;

    @IsNumber()
    @Min(0)
    kwhDeliveredDc: number;

    @IsNumber()
    batteryTemp: number;

    @IsDateString()
    timestamp: string;
}