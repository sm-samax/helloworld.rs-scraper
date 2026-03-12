import { Browser, chromium, firefox, webkit } from 'playwright';

export const BrowserService = {
  provide: 'BROWSER',
  useFactory: async (): Promise<Browser> => {
    const browserType = process.env.BROWSER_TYPE || 'chromium';

    let browser: Browser;

    switch (browserType) {
      case 'firefox':
        browser = await firefox.launch();
        break;

      case 'webkit':
        browser = await webkit.launch();
        break;

      default:
        browser = await chromium.launch();
    }

    return browser;
  },
};
