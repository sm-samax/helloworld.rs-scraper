import { Inject, Injectable } from '@nestjs/common';
import { Browser } from 'playwright';
import { AutomatedAction } from '../automated-action';

Injectable();
export class QuitBrowserAction implements AutomatedAction {
  constructor(@Inject('BROWSER') private readonly browser: Browser) {}

  execute(parameters: any = null): Promise<any> {
    return this.browser.close();
  }
}
