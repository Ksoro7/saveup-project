import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { NgSelectModule } from '@ng-select/ng-select';
// import { NgxMaskModule } from 'ngx-mask';
import { MASK_GLOBAL_CONFIG } from '../shared/app-models';
import { SharedModule } from '../shared/shared.module';
import { AscomCorrectionComponent } from './ascom-correction/ascom-correction.component';
import { BackofficeAttenteGoEgpComponent } from './backoffice-attente-go-egp/backoffice-attente-go-egp.component';
import { BackofficeSaisieBscsComponent } from './backoffice-saisie-bscs/backoffice-saisie-bscs.component';
import { BackofficeTraitementComponent } from './backoffice-traitement/backoffice-traitement.component';
import { CheckPrerequisValidationComponent } from './check-prerequis-validation/check-prerequis-validation.component';
import { CommercialCorrectionComponent } from './commercial-correction/commercial-correction.component';
import { CorbeilleRoutingModule } from './corbeille-routing.module';
import { CorbeilleComponent } from './corbeille.component';
import { ManagerSegmentComponent } from './manager-segment/manager-segment.component';
import { PriseenchargePortabiliteB2cComponent } from './priseencharge-portabilite-b2c/priseencharge-portabilite-b2c.component';
import { SaisieCommercialeComponent } from './saisie-commerciale/saisie-commerciale.component';
import { TelemarketingComponent } from './telemarketing/telemarketing.component';
import { TraitementPriseInteretComponent } from './traitement-prise-interet/traitement-prise-interet.component';
import { TraitementRobotComponent } from './traitement-robot/traitement-robot.component';
import { VerificationTraitementRobotComponent } from './verification-traitement-robot/verification-traitement-robot.component';


@NgModule({
  declarations: [
    CorbeilleComponent,
    SaisieCommercialeComponent,
    PriseenchargePortabiliteB2cComponent,
    CommercialCorrectionComponent,
    AscomCorrectionComponent,
    ManagerSegmentComponent,
    TraitementPriseInteretComponent,
    TelemarketingComponent,
    BackofficeSaisieBscsComponent,
    CheckPrerequisValidationComponent,
    BackofficeAttenteGoEgpComponent,
    BackofficeTraitementComponent,
    TraitementRobotComponent,
    VerificationTraitementRobotComponent
  ],
  imports: [
    NgbModule,
    FormsModule,
    RouterModule,
    SharedModule,
    CommonModule,
    NgSelectModule,
    ReactiveFormsModule,
    CorbeilleRoutingModule,
    // NgxMaskModule.forRoot(MASK_GLOBAL_CONFIG)
  ],
  exports: [],
})
export class CorbeilleModule {}
