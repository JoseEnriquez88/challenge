import { Controller, Get, Param, Query } from '@nestjs/common';
import {
  type ImageFiltersResponse,
  type ImageSearchQuery,
  imageSearchQuerySchema,
  type ImageSearchResponse,
  type NasaImage,
} from '@orbita/contracts';
import { Public } from '../../common/auth/public.decorator.js';
import { ZodValidationPipe } from '../../common/pipes/zod-validation.pipe.js';
import { NasaRateLimited } from './images-rate-limit.js';
import { ImagesService } from './images.service.js';

@Public()
@Controller('images')
export class ImagesController {
  constructor(private readonly images: ImagesService) {}

  @NasaRateLimited()
  @Get('search')
  search(
    @Query(new ZodValidationPipe(imageSearchQuerySchema)) query: ImageSearchQuery,
  ): Promise<ImageSearchResponse> {
    return this.images.search(query);
  }

  @Get('filters')
  filters(): ImageFiltersResponse {
    return this.images.getFilters();
  }

  // Keep it last: it would capture the fixed routes above.
  @Get(':id')
  getById(@Param('id') id: string): Promise<NasaImage> {
    return this.images.getById(id);
  }
}
