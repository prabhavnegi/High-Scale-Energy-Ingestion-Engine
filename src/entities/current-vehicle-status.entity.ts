import { Column, CreateDateColumn, Entity, PrimaryColumn, UpdateDateColumn } from "typeorm";


@Entity('current_vehicle_status')
export class CurrentVehicleStatus {

    @PrimaryColumn({name: 'vehicle_id', length: 100})
    vehicleId: string;

    @Column({name: 'soc', type: 'smallint'})
    soc: number;

    @Column({name: 'kwh_delivered_dc', type: 'decimal', precision: 12, scale: 4})
    kwhDeliveredDc: number;

    @Column({name: 'battery_temp', type: 'decimal', precision:4, scale: 2})
    batterTemp: number;

    @Column({name: 'last_update_timestamp', type: 'timestamptz'})
    lastUpdateTimestamp: Date;

    @CreateDateColumn({name: 'created_at', type: 'timestamptz'})
    createdAt: Date;

    @UpdateDateColumn({name: 'updated_at', type: 'timestamptz'})
    updatedAt: Date;

}