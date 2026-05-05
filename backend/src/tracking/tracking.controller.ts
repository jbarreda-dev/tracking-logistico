import {
  BadRequestException,
  Controller,
  Get,
  Param,
  UseGuards,
} from '@nestjs/common';

import { TrackingService } from './tracking.service';
import { BearerTokenGuard } from './common/guards/bearer-token.guard';

@Controller('api/tracking')
export class TrackingController {
  constructor(private readonly trackingService: TrackingService) {}

  @UseGuards(BearerTokenGuard)
  @Get(':guia')
  async getTrackingByGuide(@Param('guia') guia: string) {
    const cleanGuide = guia?.trim();

    if (!cleanGuide) {
      throw new BadRequestException('El número de guía es requerido');
    }

    const guidePattern = /^[a-zA-Z0-9-]+$/;

    if (!guidePattern.test(cleanGuide)) {
      throw new BadRequestException(
        'El número de guía solo puede contener letras, números y guiones',
      );
    }

    return this.trackingService.findByTrackingNumber(cleanGuide.toUpperCase());
  }
}