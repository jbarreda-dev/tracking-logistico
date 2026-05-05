import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Shipment } from './entities/shipment.entity';

@Injectable()
export class TrackingService {
  constructor(
    @InjectRepository(Shipment)
    private readonly shipmentRepository: Repository<Shipment>,
  ) {}

  async findByTrackingNumber(trackingNumber: string) {
    const shipment = await this.shipmentRepository.findOne({
      where: { trackingNumber },
      relations: {
        currentWarehouse: true,
        events: {
          warehouse: true,
        },
      },
      order: {
        events: {
          eventDate: 'DESC',
        },
      },
    });

    if (!shipment) {
      throw new NotFoundException(
        `No se encontró información para la guía ${trackingNumber}`,
      );
    }

    return {
      trackingNumber: shipment.trackingNumber,
      currentStatus: shipment.currentStatus,
      currentWarehouse: {
        id: shipment.currentWarehouse.id,
        name: shipment.currentWarehouse.name,
        address: shipment.currentWarehouse.address,
      },
      history: shipment.events.map((event) => ({
        status: event.status,
        description: event.description,
        warehouse: event.warehouse.name,
        eventDate: event.eventDate,
      })),
    };
  }
}