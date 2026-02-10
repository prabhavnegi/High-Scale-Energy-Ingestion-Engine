import { IsString, IsNumber, Min, IsDateString, Length } from "class-validator";


export class MeterTelemetryDto{

    @IsString()
    @Length(1,)
    meterId: string;
    
    @IsNumber()
    @Min(0)
    kwhConsumedAc: number;

    @IsNumber()
    voltage: number;

    @IsDateString()
    timestamp: string;
}