import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Shipment } from './shipment.entity';
import { ShipmentEvent } from './shipment-event.entity';

@Entity('warehouses')
export class Warehouse {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ length: 100 })
  name!: string;

  @Column({ length: 200, nullable: true })
  address!: string;

  @OneToMany(() => Shipment, (shipment) => shipment.currentWarehouse)
  shipments!: Shipment[];

  @OneToMany(() => ShipmentEvent, (event) => event.warehouse)
  events!: ShipmentEvent[];
}