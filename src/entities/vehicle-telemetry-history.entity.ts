import { timeStamp } from "console";
import { Column, CreateDateColumn, Entity, Index, PrimaryGeneratedColumn} from "typeorm";


@Entity('vehicle_telemetry_history')
@Index(['vehicleId', 'timeStamp'])
export class VehicleTelemetryHistory {

    @PrimaryGeneratedColumn('increment')
    id: number;

    @Column({name: 'vehicle_id', length: 100})
    vehicleId: string;

    @Column({name: 'soc', type: 'smallint'})
    soc: number;

    @Column({name: 'kwh_delivered_dc', type: 'decimal', precision: 12, scale: 4})
    kwhDeliveredDc: number;

    @Column({name: 'battery_temp', type: 'decimal', precision:4, scale: 2})
    batteryTemp: number;

    @Column({name: 'timestamp', type: 'timestamptz'})
    timeStamp: Date;

    @CreateDateColumn({name: 'created_at', type: 'timestamptz'})
    createdAt: Date;

}