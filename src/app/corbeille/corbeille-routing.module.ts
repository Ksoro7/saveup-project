import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CorbeilleComponent } from './corbeille.component';
import { CorrectionRadiusComponent } from './correction-radius/correction-radius.component';
import { ExploitationRadiusTvComponent } from './exploitation-radius-tv/exploitation-radius-tv.component';
import { BoRecouvrementComponent } from './bo-recouvrement/bo-recouvrement.component';
import { AscomCorrectionComponent } from './ascom-correction/ascom-correction.component';
import { ConduiteActiviteProductionInacheveeComponent } from './conduite-activite-production-inachevee/conduite-activite-production-inachevee.component';
import { MaintenanceBlAdslComponent } from './maintenance-bl-adsl/maintenance-bl-adsl.component';
import { EquipeOssComponent } from './equipe-oss/equipe-oss.component';
import { BoReclamationB2bComponent } from './bo-reclamation-b2b/bo-reclamation-b2b.component';
import { BoFacturationComponent } from './bo-facturation/bo-facturation.component';
import { BoReclamationB2cComponent } from './bo-reclamation-b2c/bo-reclamation-b2c.component';
import { MaintenanceBlFibreComponent } from './maintenance-bl-fibre/maintenance-bl-fibre.component';
import { BoHomologationComponent } from './bo-homologation/bo-homologation.component';
import { ExploitationServiceIpComponent } from './exploitation-service-ip/exploitation-service-ip.component';



const routes: Routes = [
  {
    path: 'corbeille',
    component: CorbeilleComponent,
    children: [
      {
        path: 'correction-radius',
        component: CorrectionRadiusComponent
      },
      {
        path: 'exploitation-radius-tv',
        component: ExploitationRadiusTvComponent
      },
      {
        path: 'bo-recouvrement',
        component: BoRecouvrementComponent
      },
      {
        path: 'ascom-correction',
        component: AscomCorrectionComponent
      },
      {
        path: 'conduite-activite-production-inachevee',
        component: ConduiteActiviteProductionInacheveeComponent
      },
      {
        path: 'maintenance-bl-adsl',
        component: MaintenanceBlAdslComponent
      },
      {
        path: 'equipe-oss',
        component: EquipeOssComponent
      },
      {
        path: 'backoffice-reclamation-b2b',
        component: BoReclamationB2bComponent
      },
      {
        path: 'backoffice-facturation',
        component: BoFacturationComponent
      },
      {
        path: 'bo-reclamation-b2c',
        component: BoReclamationB2cComponent
      },
      {
        path: 'maintenance-bl-fibre',
        component: MaintenanceBlFibreComponent
      },
      {
        path: 'backoffice-homologation',
        component: BoHomologationComponent
      },
      {
        path: 'exploitation-service-ip',
        component: ExploitationServiceIpComponent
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
