import {
  Column,
  Entity,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  JoinColumn,
} from 'typeorm';

import { Warehouse } from './warehouse.entity';
import { ShipmentEvent } from './shipment-event.entity';

@Entity('shipments')
export class Shipment {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ name: 'tracking_number', length: 30, unique: true })
  trackingNumber!: string;

  @Column({ name: 'current_status', length: 50 })
  currentStatus!: string;

  @Column({ name: 'current_warehouse_id' })
  currentWarehouseId!: number;

  @ManyToOne(() => Warehouse, (warehouse) => warehouse.shipments)
  @JoinColumn({ name: 'current_warehouse_id' })
  currentWarehouse!: Warehouse;

  @OneToMany(() => ShipmentEvent, (event) => event.shipment)
  events!: ShipmentEvent[];
}