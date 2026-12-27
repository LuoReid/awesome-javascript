import { ApplicationConfig, LOCALE_ID, provideBrowserGlobalErrorListeners } from '@angular/core';
import localeFr from '@angular/common/locales/fr';
import { registerLocaleData } from '@angular/common';
import { DiscountService } from './discount.service';
import { Model } from './repository.model';
import { SimpleDataSource } from './datasource.model';
import { LogService } from './log.service';
registerLocaleData(localeFr);
export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    // { provide: LOCALE_ID, useValue: 'fr-FR' },
    DiscountService,
    Model,
    SimpleDataSource,
    { provide: LogService, useClass: LogService },
    // LogService,
  ],
};
