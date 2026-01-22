import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CorbeilleComponent } from './corbeille.component';
import { CorrectionRadiusComponent } from './correction-radius/correction-radius.component';
import { ExploitationRadiusTvComponent } from './exploitation-radius-tv/exploitation-radius-tv.component';
import { BoRecouvrementComponent } from './bo-recouvrement/bo-recouvrement.component';
import { ConduiteActiviteProductionInacheveeComponent } from './conduite-activite-production-inachevee/conduite-activite-production-inachevee.component';
import { MaintenanceBlAdslComponent } from './maintenance-bl-adsl/maintenance-bl-adsl.component';
import { EquipeOssComponent } from './equipe-oss/equipe-oss.component';
import { BoReclamationB2bComponent } from './bo-reclamation-b2b/bo-reclamation-b2b.component';
import { BoFacturationComponent } from './bo-facturation/bo-facturation.component';
import { BoReclamationB2cComponent } from './bo-reclamation-b2c/bo-reclamation-b2c.component';
import { MaintenanceBlFibreComponent } from './maintenance-bl-fibre/maintenance-bl-fibre.component';
import { BoHomologationComponent } from './bo-homologation/bo-homologation.component';
import { ExploitationServiceIpComponent } from './exploitation-service-ip/exploitation-service-ip.component';
import { ServiceConsommateurComponent } from './service-consommateur/service-consommateur.component';
import { ProvisionningEtProductionComponent } from './provisionning-et-production/provisionning-et-production.component';
import { SmcComponent } from './smc/smc.component';
import { SmcFixeNiveau2Component } from './smc-fixe-niveau2/smc-fixe-niveau2.component';
import { AccueilDoComponent } from './accueil-do/accueil-do.component';
import { AssistanceCeaComponent } from './assistance-cea/assistance-cea.component';
import { AssistanceCoachNumeriqueComponent } from './assistance-coach-numerique/assistance-coach-numerique.component';
import { AssistanceTechnique2B2bComponent } from './assistance-technique-2-b2b/assistance-technique-2-b2b.component';
import { TmcFacturationComponent } from './tmc-facturation/tmc-facturation.component';
import { TmcApplicationComponent } from './tmc-application/tmc-application.component';
import { TechnicienBlFibreComponent } from './technicien-bl-fibre/technicien-bl-fibre.component';
import { ResponsableDeZoneComponent } from './responsable-de-zone/responsable-de-zone.component';
import { ParametrageAdresseIpMessagerieComponent } from './parametrage-adresse-ip-messagerie/parametrage-adresse-ip-messagerie.component';
import { SisComponent } from './sis/sis.component';
import { TechnicienComponent } from './technicien/technicien.component';
import { BbfChoixPartenaireTravauxComponent } from './bbf-choix-partenaire-travaux/bbf-choix-partenaire-travaux.component';
import { PartenaireNegociationComponent } from './partenaire-negociation/partenaire-negociation.component';
import { PartenaireEtudeComponent } from './partenaire-etude/partenaire-etude.component';
import { PartenaireTravauxComponent } from './partenaire-travaux/partenaire-travaux.component';
import { PartenaireCorrectionTravauxComponent } from './partenaire-correction-travaux/partenaire-correction-travaux.component';
import { Path } from 'leaflet';
import { ResponsableVtAffecterTechnicienComponent } from './responsable-vt-affecter-technicien/responsable-vt-affecter-technicien.component';
import { TechnicienVtControleConformiteComponent } from './technicien-vt-controle-conformite/technicien-vt-controle-conformite.component';
import { EquipeNumerisationNumerisationComponent } from './equipe-numerisation-numerisation/equipe-numerisation-numerisation.component';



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
        path: 'bo-reclamation-b2b',
        component: BoReclamationB2bComponent
      },
      {
        path: 'bo-facturation',
        component: BoFacturationComponent
      },
      {
        path: 'maintenance-bl-fibre',
        component: MaintenanceBlFibreComponent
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
        path: 'bo-homologation',
        component: BoHomologationComponent
      },
      {
        path: 'exploitation-service-ip',
        component: ExploitationServiceIpComponent
      },
      {
        path: 'service-consommateur',
        component: ServiceConsommateurComponent
      },
      {
        path: 'provisionning-et-production',
        component: ProvisionningEtProductionComponent
      },
      {
        path: 'smc',
        component: SmcComponent
      },
      {
        path: 'smc-fixe-niveau-2',
        component: SmcFixeNiveau2Component
      },
      {
        path: 'accueil-do',
        component:AccueilDoComponent
      },
      {
        path: 'cea',
        component: AssistanceCeaComponent
      },
      {
        path: 'assistance-coach-numerique',
        component: AssistanceCoachNumeriqueComponent
      },
      {
        path: 'assistance-technique-b2b',
        component: AssistanceTechnique2B2bComponent
      },
      {
        path: 'assistance-technique-b2c',
        component: AssistanceTechnique2B2bComponent
      },
      {
        path: 'tmc-facturation',
        component: TmcFacturationComponent
      },
      {
        path: 'tmc-application',
        component: TmcApplicationComponent
      },
      {
        path: 'technicien-bl-fibre',
        component: TechnicienBlFibreComponent
      },
      {
        path: 'responsable-de-zone',
        component: ResponsableDeZoneComponent
      },
      {
        path: 'reception-ma-box-orange',
        component: ProvisionningEtProductionComponent
      },
      {
        path: 'parametrage-adresse-ip-messagerie',
        component: ParametrageAdresseIpMessagerieComponent
      },
      {
        path: 'sis',
        component: SisComponent
      },
      {
        path: 'technicien',
        component: TechnicienComponent
      },
      {
        path: 'bbf-choix-partenaire-travaux',
        component: BbfChoixPartenaireTravauxComponent

      }, 
      {
        path:'partenaire-negociation', 
        component:PartenaireNegociationComponent
      },
      {
        path:'partenaire-etude',
        component:PartenaireEtudeComponent
      },
      {
        path:'partenaire-travaux',
        component:PartenaireTravauxComponent
      },
      {
        path:'partenaire-travaux-correction',
        component:PartenaireCorrectionTravauxComponent,
      },
      {
        path:'responsable-vt-affecter-technicien',
        component:ResponsableVtAffecterTechnicienComponent

      },
      {
        path:'technicien-vt-controle-conformite',
        component:TechnicienVtControleConformiteComponent
      },
      {
        path:'equipe-numerisation-numerisation',
        component:EquipeNumerisationNumerisationComponent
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
