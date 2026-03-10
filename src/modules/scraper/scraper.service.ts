import { Inject, Injectable } from '@nestjs/common';
import { Browser, Page } from 'playwright';
import { OpenHelloWorldRsAction } from '../automated-action/open-hello-world-rs-action/open-hello-world-rs-action';
import { QuitBrowserAction } from '../automated-action/quit-browser-action/quit-browser-action';

@Injectable()
export class ScraperService {
  constructor(
    private readonly openHelloWorldRsAction: OpenHelloWorldRsAction,
    private readonly quitBrowserAction: QuitBrowserAction,
  ) {}

  public async scrape(): Promise<void> {
    await this.openHelloWorldRsAction.execute();
    await this.quitBrowserAction.execute();
  }
}
