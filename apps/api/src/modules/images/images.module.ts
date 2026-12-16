import { Module } from '@nestjs/common';
import { ImagesController } from './images.controller.js';
import { ImagesRepository } from './images.repository.js';
import { ImagesService } from './images.service.js';
import { CuriositySource } from './sources/curiosity.source.js';
import { ImageLibrarySource } from './sources/image-library.source.js';
import { NasaHttpClient } from './sources/nasa-http.client.js';
import { PerseveranceSource } from './sources/perseverance.source.js';

@Module({
  controllers: [ImagesController],
  providers: [
    ImagesService,
    ImagesRepository,
    NasaHttpClient,
    ImageLibrarySource,
    CuriositySource,
    PerseveranceSource,
  ],
  exports: [ImagesService],
})
export class ImagesModule {}
