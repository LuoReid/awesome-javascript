import { ApplicationConfig, LOCALE_ID, provideBrowserGlobalErrorListeners } from '@angular/core';
import localeFr from '@angular/common/locales/fr';
import { registerLocaleData } from '@angular/common';
import { DiscountService } from './discount.service';
import { Model } from './repository.model';
import { SimpleDataSource } from './datasource.model';
import { LOG_SERVICE, LogLevel, LogService, SpecialLogService } from './log.service';
registerLocaleData(localeFr);

let logger = new LogService();
logger.minimumLevel = LogLevel.DEBUG;

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    // { provide: LOCALE_ID, useValue: 'fr-FR' },
    DiscountService,
    {
      provide: LogService,
      useFactory: () => {
        let logger = new LogService();
        logger.minimumLevel = LogLevel.DEBUG;
        return logger;
      },
    },
    Model,
    SimpleDataSource,
  ],
};
