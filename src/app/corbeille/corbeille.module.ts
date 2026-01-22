import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { NgSelectModule } from '@ng-select/ng-select';
// import { NgxMaskModule } from 'ngx-mask';
import { MASK_GLOBAL_CONFIG } from '../shared/app-models';
import { SharedModule } from '../shared/shared.module';
import { BoFacturationComponent} from './bo-facturation/bo-facturation.component';
import { BoReclamationB2bComponent } from './bo-reclamation-b2b/bo-reclamation-b2b.component';
import { BoHomologationComponent } from './bo-homologation/bo-homologation.component';
import { BoReclamationB2cComponent } from './bo-reclamation-b2c/bo-reclamation-b2c.component';
import { BoRecouvrementComponent } from './bo-recouvrement/bo-recouvrement.component';
import { CorbeilleRoutingModule } from './corbeille-routing.module';
import { CorbeilleComponent } from './corbeille.component';
import { ConduiteActiviteProductionInacheveeComponent} from './conduite-activite-production-inachevee/conduite-activite-production-inachevee.component';
import { ExploitationRadiusTvComponent} from './exploitation-radius-tv/exploitation-radius-tv.component';
import { CorrectionRadiusComponent } from './correction-radius/correction-radius.component';
import { EquipeOssComponent } from './equipe-oss/equipe-oss.component';
import { MaintenanceBlAdslComponent } from './maintenance-bl-adsl/maintenance-bl-adsl.component';
import { MaintenanceBlFibreComponent} from './maintenance-bl-fibre/maintenance-bl-fibre.component';
import { ExploitationServiceIpComponent} from './exploitation-service-ip/exploitation-service-ip.component';
import { AccueilDoComponent } from './accueil-do/accueil-do.component';
import { AssistanceCeaComponent } from './assistance-cea/assistance-cea.component';
import { AssistanceCoachNumeriqueComponent } from './assistance-coach-numerique/assistance-coach-numerique.component';
import { AssistanceNiveau2Component } from './assistance-niveau2/assistance-niveau2.component';
import { AssistanceTechnique2B2bComponent } from './assistance-technique-2-b2b/assistance-technique-2-b2b.component';
import { AssistanceTechnique2B2cComponent } from './assistance-technique-2-b2c/assistance-technique-2-b2c.component';
import { ParametrageAdresseIpMessagerieComponent } from './parametrage-adresse-ip-messagerie/parametrage-adresse-ip-messagerie.component';
import { ProvisionningEtProductionComponent } from './provisionning-et-production/provisionning-et-production.component';
import { ReceptionMaBoxOrangeComponent } from './reception-ma-box-orange/reception-ma-box-orange.component';
import { ResponsableDeZoneComponent } from './responsable-de-zone/responsable-de-zone.component';
import { ServiceConsommateurComponent } from './service-consommateur/service-consommateur.component';
import { SisComponent } from './sis/sis.component';
import { SmcComponent } from './smc/smc.component';
import { SmcFixeNiveau2Component } from './smc-fixe-niveau2/smc-fixe-niveau2.component';
import { TechnicienComponent } from './technicien/technicien.component';
import { TechnicienBlFibreComponent } from './technicien-bl-fibre/technicien-bl-fibre.component';
import { TmcApplicationComponent } from './tmc-application/tmc-application.component';
import { TmcFacturationComponent } from './tmc-facturation/tmc-facturation.component';
import { ToastrModule } from 'ngx-toastr';
import {MatExpansionModule} from '@angular/material/expansion';
import { FrmReassignTaskComponent } from './frm-reassign-task/frm-reassign-task.component';
import { FrmReassignTaskBlComponent } from './frm-reassign-task-bl/frm-reassign-task-bl.component';
import { BbfChoixPartenaireTravauxComponent } from './bbf-choix-partenaire-travaux/bbf-choix-partenaire-travaux.component';
import { PartenaireNegociationComponent } from './partenaire-negociation/partenaire-negociation.component';
import { PartenaireEtudeComponent } from './partenaire-etude/partenaire-etude.component';
import { PartenaireTravauxComponent } from './partenaire-travaux/partenaire-travaux.component';
import { PartenaireCorrectionTravauxComponent } from './partenaire-correction-travaux/partenaire-correction-travaux.component';
import { ResponsableVtAffecterTechnicienComponent } from './responsable-vt-affecter-technicien/responsable-vt-affecter-technicien.component';
import { TechnicienVtControleConformiteComponent } from './technicien-vt-controle-conformite/technicien-vt-controle-conformite.component';
import { EquipeNumerisationNumerisationComponent } from './equipe-numerisation-numerisation/equipe-numerisation-numerisation.component'


@NgModule({
  declarations: [
    CorbeilleComponent,
    AccueilDoComponent,
    AssistanceCeaComponent,
    AssistanceCoachNumeriqueComponent,
    AssistanceNiveau2Component,
    AssistanceTechnique2B2bComponent,
    AssistanceTechnique2B2cComponent,
    BoFacturationComponent,
    BoHomologationComponent,
    BoReclamationB2bComponent,
    BoReclamationB2cComponent,
    BoRecouvrementComponent,
    ConduiteActiviteProductionInacheveeComponent,
    CorrectionRadiusComponent,
    ExploitationRadiusTvComponent,
    EquipeOssComponent,
    ExploitationServiceIpComponent,
    MaintenanceBlAdslComponent,
    MaintenanceBlFibreComponent,
    ParametrageAdresseIpMessagerieComponent,
    ProvisionningEtProductionComponent,
    ReceptionMaBoxOrangeComponent,
    ResponsableDeZoneComponent,
    ServiceConsommateurComponent,
    SisComponent,
    SmcComponent,
    SmcFixeNiveau2Component,
    TechnicienComponent,
    TechnicienBlFibreComponent,
    TmcApplicationComponent,
    TmcFacturationComponent,
    FrmReassignTaskComponent,
    FrmReassignTaskBlComponent,
    BbfChoixPartenaireTravauxComponent,
    PartenaireNegociationComponent,
    PartenaireEtudeComponent,
    PartenaireTravauxComponent,
    PartenaireCorrectionTravauxComponent,
    ResponsableVtAffecterTechnicienComponent,
    TechnicienVtControleConformiteComponent,
    EquipeNumerisationNumerisationComponent,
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
    MatExpansionModule,
    ToastrModule.forRoot(),
    // NgxMaskModule.forRoot(MASK_GLOBAL_CONFIG)
  ],
  exports: [],
})
export class CorbeilleModule {}
