import { Browser, BrowserContext, firefox } from 'playwright';

export const BrowserContextService = {
  provide: 'BROWSER_CONTEXT',
  useFactory: async (browser: Browser): Promise<BrowserContext> => {
    const context: BrowserContext = await browser
      .browserType()
      .launchPersistentContext(process.env.BROWSER_DATA_DIR ?? '/tmp');
    context.setDefaultTimeout(Number(process.env.DEFAULT_TIMEOUT) || 10000);
    return context;
  },
  inject: [{ token: 'BROWSER', optional: false }],
};
