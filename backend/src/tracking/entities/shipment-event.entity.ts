import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { Shipment } from './shipment.entity';
import { Warehouse } from './warehouse.entity';

@Entity('shipment_events')
export class ShipmentEvent {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ name: 'shipment_id' })
  shipmentId!: number;

  @Column({ name: 'warehouse_id' })
  warehouseId!: number;

  @Column({ length: 50 })
  status!: string;

  @Column({ length: 255, nullable: true })
  description!: string;

  @Column({ name: 'event_date', type: 'datetime' })
  eventDate!: Date;

  @ManyToOne(() => Shipment, (shipment) => shipment.events)
  @JoinColumn({ name: 'shipment_id' })
  shipment!: Shipment;

  @ManyToOne(() => Warehouse, (warehouse) => warehouse.events)
  @JoinColumn({ name: 'warehouse_id' })
  warehouse!: Warehouse;
}