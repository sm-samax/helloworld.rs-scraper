import { Module } from '@nestjs/common';
import { BrowserService } from './browser.service';
import { BrowserContextService } from './browser-context.service';

@Module({
  providers: [BrowserService, BrowserContextService],
  exports: [BrowserService, BrowserContextService],
})
export class BrowserModule {}
