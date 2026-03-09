import { Browser, firefox } from 'playwright';

export const BrowserService = {
  provide: 'BROWSER',
  useFactory: async (): Promise<Browser> => {
    return await firefox.launch();
  },
};
