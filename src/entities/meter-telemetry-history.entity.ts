import { Column, CreateDateColumn, Entity, PrimaryColumn, PrimaryGeneratedColumn, Index} from "typeorm";


@Entity('meter_telemetry_history')
@Index(['meterId', 'timestamp'])
export class MeterTelemetryHistory {

    @PrimaryGeneratedColumn('increment')
    id: number;

    @Column({name: 'meter_id', length: 100})
    meterId: string;

    @Column({name: 'kwh_consumed_ac', type: 'decimal', precision: 12, scale: 4})
    kwhConsumedAc: number;

    @Column({name: 'voltage', type: 'decimal', precision: 8, scale: 2})
    voltage: number;

    @Column({name: 'timestamp', type: 'timestamptz'})
    timestamp: Date;

    @CreateDateColumn({name: 'created_at', type: 'timestamptz'})
    createdAt: Date;
}