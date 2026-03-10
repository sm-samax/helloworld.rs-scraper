import { Module } from '@nestjs/common';
import { BrowserModule } from '../browser/browser.module';
import { OpenHelloWorldRsAction } from './open-hello-world-rs-action/open-hello-world-rs-action';
import { QuitBrowserAction } from './quit-browser-action/quit-browser-action';

@Module({
  imports: [BrowserModule],
  providers: [OpenHelloWorldRsAction, QuitBrowserAction],
  exports: [OpenHelloWorldRsAction, QuitBrowserAction],
})
export class AutomatedActionModule {}
