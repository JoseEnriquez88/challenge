import { Controller, Get, HttpCode, Param, Post } from '@nestjs/common';
import type { ImageEnrichment } from '@orbita/contracts';
import type { AuthUser } from '../../common/auth/authenticated-request.js';
import { CurrentUser } from '../../common/auth/current-user.decorator.js';
import { EnrichmentService } from './enrichment.service.js';

@Controller('images/:id/enrichment')
export class EnrichmentController {
  constructor(private readonly enrichment: EnrichmentService) {}

  @Get()
  find(@Param('id') id: string): Promise<ImageEnrichment> {
    return this.enrichment.find(id);
  }

  @Post()
  @HttpCode(200)
  generate(@CurrentUser() user: AuthUser, @Param('id') id: string): Promise<ImageEnrichment> {
    return this.enrichment.generate(user.id, id);
  }
}
