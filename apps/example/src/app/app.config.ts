import { ApplicationConfig, LOCALE_ID, provideBrowserGlobalErrorListeners } from '@angular/core';
import localeFr from '@angular/common/locales/fr';
import { registerLocaleData } from '@angular/common';
import { DiscountService } from './common/discount.service';
import { Model, SimpleDataSource } from '../app/model';
import {
  LOG_LEVEL,
  LOG_SERVICE,
  LogLevel,
  LogService,
  SpecialLogService,
} from './common/log.service';
import { VALUE_SERVICE } from './common/valueDisplay.directive';
registerLocaleData(localeFr);

let logger = new LogService();
logger.minimumLevel = LogLevel.DEBUG;

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    // { provide: LOCALE_ID, useValue: 'fr-FR' },
    DiscountService,
    LogService,
    // { provide: LOG_LEVEL, useValue: LogLevel.ERROR },
    // { provide: 'debugLevel', useExisting: LOG_LEVEL },
    // {
    //   provide: LogService,
    //   deps: ['debugLevel'],
    //   useFactory: (level: LogLevel) => {
    //     let logger = new LogService();
    //     logger.minimumLevel = level;
    //     return logger;
    //   },
    // },
    { provide: VALUE_SERVICE, useValue: 'Apples' },
    Model,
    SimpleDataSource,
  ],
};
