import { MeterTelemetryDto } from "./meter-telemetry.dto";
import { VehicleTelemetryDto } from "./vehicle-telemetry.dto";

export class IngestionDataDto{
    type: string;
    data: MeterTelemetryDto | VehicleTelemetryDto
}