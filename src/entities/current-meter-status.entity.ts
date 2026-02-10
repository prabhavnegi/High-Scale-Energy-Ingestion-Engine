import { Column, CreateDateColumn, Entity, PrimaryColumn, UpdateDateColumn } from "typeorm";


@Entity('current_meter_status')
export class CurrentMeterStatus {

    @PrimaryColumn({name: 'meter_id', length: 100})
    meterId: string;

    @Column({name: 'kwh_consumed_ac', type: 'decimal', precision: 12, scale: 4})
    kwhConsumedAc: number;

    @Column({name: 'voltage', type: 'decimal', precision: 8, scale: 2})
    voltage: number;

    @Column({name: 'last_update_timestamp', type: 'timestamptz'})
    lastUpdateTimestamp: Date;

    @CreateDateColumn({name: 'created_at', type: 'timestamptz'})
    createdAt: Date;

    @UpdateDateColumn({name: 'updated_at', type: 'timestamptz'})
    updatedAt: Date;

}