import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CorbeilleComponent } from './corbeille.component';
import { SaisieCommercialeComponent } from './saisie-commerciale/saisie-commerciale.component';
import { PriseenchargePortabiliteB2cComponent } from './priseencharge-portabilite-b2c/priseencharge-portabilite-b2c.component';
import { CommercialCorrectionComponent } from './commercial-correction/commercial-correction.component';
import { AscomCorrectionComponent } from './ascom-correction/ascom-correction.component';
import { ManagerSegmentComponent } from './manager-segment/manager-segment.component';
import { TraitementPriseInteretComponent } from './traitement-prise-interet/traitement-prise-interet.component';
import { TelemarketingComponent } from './telemarketing/telemarketing.component';
import { BackofficeSaisieBscsComponent } from './backoffice-saisie-bscs/backoffice-saisie-bscs.component';
import { BackofficeAttenteGoEgpComponent } from './backoffice-attente-go-egp/backoffice-attente-go-egp.component';
import { CheckPrerequisValidationComponent } from './check-prerequis-validation/check-prerequis-validation.component';
import { TraitementRobotComponent } from './traitement-robot/traitement-robot.component';
import { BackofficeTraitementComponent } from './backoffice-traitement/backoffice-traitement.component';
import { VerificationTraitementRobotComponent } from './verification-traitement-robot/verification-traitement-robot.component';



const routes: Routes = [
  {
    path: 'corbeille',
    component: CorbeilleComponent,
    children: [
      {
        path: 'saisie-commerciale',
        component: SaisieCommercialeComponent
      },
      {
        path: 'priseencharge-portabilite-b2c',
        component: PriseenchargePortabiliteB2cComponent
      },
      {
        path: 'commercial-correction',
        component: CommercialCorrectionComponent
      },
      {
        path: 'ascom-correction',
        component: AscomCorrectionComponent
      },
      {
        path: 'manager-segment',
        component: ManagerSegmentComponent
      },
      {
        path: 'traitement-prise-interet',
        component: TraitementPriseInteretComponent
      },
      {
        path: 'telemarketing',
        component: TelemarketingComponent
      },
      {
        path: 'backoffice-saisie-bscs',
        component: BackofficeSaisieBscsComponent
      },
      {
        path: 'backoffice-attente-go-egp',
        component: BackofficeAttenteGoEgpComponent
      },
      {
        path: 'check-prerequis-validation',
        component: CheckPrerequisValidationComponent
      },
      {
        path: 'traitement-robot',
        component: TraitementRobotComponent
      },
      {
        path: 'backoffice-traitement',
        component: BackofficeTraitementComponent
      },
      {
        path: 'verification-traitement-robot',
        component: VerificationTraitementRobotComponent
      }
    ]
  }
];
@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
  declarations: [],
})
export class CorbeilleRoutingModule {}
