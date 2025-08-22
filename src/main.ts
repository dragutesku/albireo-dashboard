import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { provideRouter, TitleStrategy } from '@angular/router';
import { provideAnimations } from '@angular/platform-browser/animations';
import { importProvidersFrom } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TimesheetModule } from './app/pages/timesheet/timesheet.module';
import { NZ_I18N } from 'ng-zorro-antd/i18n';
import { en_US } from 'ng-zorro-antd/i18n';
import { registerLocaleData } from '@angular/common';
import en from '@angular/common/locales/en';
import { routes } from './app/app-routing.module';
import { provideHttpClient } from '@angular/common/http';
import { IconDefinition } from '@ant-design/icons-angular';
import { provideNzIcons } from 'ng-zorro-antd/icon';

import * as AllIcons from '@ant-design/icons-angular/icons';
import { CustomTitleStrategy } from './app/shared/services/core/custom-title-strategy';
const antDesignIcons = AllIcons as Record<string, IconDefinition>;
const icons: IconDefinition[] = Object.keys(antDesignIcons).map(key => antDesignIcons[key])

registerLocaleData(en);

bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(routes),
    provideAnimations(),
    provideHttpClient(),
    provideNzIcons(icons),
    importProvidersFrom(FormsModule, TimesheetModule),
    { provide: NZ_I18N, useValue: en_US },
        {
      provide: TitleStrategy, 
      // Will tell Angular DI to inject our CustomTitleStrategy class when TitleStrategy is requested 
      useClass: CustomTitleStrategy, 
    },
  ]
}).catch(err => console.error(err));
