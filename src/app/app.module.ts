import { LOCALE_ID, NgModule } from '@angular/core';
import { CommonModule, registerLocaleData } from '@angular/common';
import { BrowserModule } from '@angular/platform-browser';
import { NgbDateParserFormatter, NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { LaddaModule } from 'angular2-ladda';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { SharedModule } from './shared/shared.module';
import { AuthComponent } from './auth/auth.component';
import { LayoutModule } from './layout/layout.module';
import { PagesModule } from './pages/pages.module';
import { NgbDateCustomParserFormatter } from './shared/services/utilities.service';
import { ToastrModule } from 'ngx-toastr';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { CorbeilleModule } from './corbeille/corbeille.module';
 import { NgWizardModule, NgWizardConfig, THEME } from 'ng-wizard';
import { NgxDropzoneModule } from 'ngx-dropzone';
import { LeafletModule } from '@asymmetrik/ngx-leaflet';
//  import { NgxMaskModule } from 'ngx-mask';
import { AuthGuardService } from './auth/auth-guard.service.ts.service';
import { SearchPipe } from './shared/search.pipe';
import localeFr from '@angular/common/locales/fr';
import localeFrExtra from '@angular/common/locales/extra/fr';
import { HttpConfigInterceptor } from './shared/services/rest-api.service';
import { LoaderInterceptor } from './shared/services/loader-interceptor.service';
import { LoaderService } from './shared/services/loader.service';
import { MASK_GLOBAL_CONFIG } from './shared/app-models';
import { HeaderCounterService } from './shared/services/header-counter.service';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

const ngWizardConfig: NgWizardConfig = {
  theme: THEME.default,
};

registerLocaleData(localeFr, 'fr', localeFrExtra);

@NgModule({
  declarations: [AppComponent, AuthComponent, SearchPipe],
  imports: [
    BrowserModule,
    CommonModule,
    BrowserAnimationsModule,
    ToastrModule.forRoot(),
    NgxDropzoneModule,
    LeafletModule,
    AppRoutingModule,
    HttpClientModule,
    SharedModule,
    LayoutModule,
    PagesModule,
    CorbeilleModule,
    NgbModule,
    FormsModule,
    ReactiveFormsModule,
    FontAwesomeModule
    // NgxMaskModule.forRoot(MASK_GLOBAL_CONFIG),
    // NgWizardModule.forRoot(ngWizardConfig) 
  ],
  providers: [
    /** // FOR GLOBALE HTTP LOADER 
    {
      provide: HTTP_INTERCEPTORS,
      useClass: LoaderInterceptor,
      multi: true,
    },
     */
    {
      provide: HTTP_INTERCEPTORS,
      useClass: HttpConfigInterceptor,
      multi: true,
    },
    { provide: NgbDateParserFormatter, useClass: NgbDateCustomParserFormatter },
    HeaderCounterService,
    AuthGuardService,
    { provide: LOCALE_ID, useValue: 'fr-FR' },
  ],
  bootstrap: [AppComponent],
  exports: [],
})
export class AppModule {}
