import { ApplicationConfig, LOCALE_ID, provideBrowserGlobalErrorListeners } from '@angular/core';
import localeFr from '@angular/common/locales/fr';
import { registerLocaleData } from '@angular/common';
import { DiscountService } from './discount.service';
import { Model } from './repository.model';
import { SimpleDataSource } from './datasource.model';
import { LOG_SERVICE, LogService, SpecialLogService } from './log.service';
registerLocaleData(localeFr);
export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    // { provide: LOCALE_ID, useValue: 'fr-FR' },
    DiscountService,
    { provide: LOG_SERVICE, useClass: LogService, multi: true },
    { provide: LOG_SERVICE, useClass: SpecialLogService, multi: true },
    Model,
    SimpleDataSource,
  ],
};
