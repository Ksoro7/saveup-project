import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ActivatedRoute } from '@angular/router';
import { CommonUtilitiesService } from 'src/app/shared/services/common-utilities.service';
import { DtoServicesService} from 'src/app/shared/services/dto.service';
import { SecurityService } from 'src/app/shared/services/security.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { SpeRegularisationComponent } from 'src/app/shared/modals/spe-regularisation/spe-regularisation.component';
import { SpeHeureNegativeComponent } from 'src/app/shared/modals/spe-heure-negative/spe-heure-negative.component';
import { SpeAccountingComponent } from 'src/app/shared/modals/spe-accounting/spe-accounting.component';
import { SpeDeconnexionComponent } from 'src/app/shared/modals/spe-deconnexion/spe-deconnexion.component';
import { ApiMFlowService } from 'src/app/shared/services/rest-api.service';

@Component({
  selector: 'app-responsable-de-zone',
  templateUrl: './responsable-de-zone.component.html',
  styleUrls: ['./responsable-de-zone.component.scss']
})
export class ResponsableDeZoneComponent implements OnInit {
  listEntreprisePrestataireBl: any;
  hidethis: boolean = false;
  actor: any;
  filterActor: any[] = [];
  $item: any;
  private dlg: any = null;
  private zoneClient: any = null;
  $listActor: any;
  modalRef: any;

  constructor(
    private http: HttpClient,
    private commonUtilities: CommonUtilitiesService,
    private dto: DtoServicesService,
    private route: ActivatedRoute,
    private security: SecurityService,
    private modalService: NgbModal,
    private apiMflow:ApiMFlowService
    
  ) { }

  ngOnInit(): void {
    this.listEntreprisePrestataireBl = this.commonUtilities.listEntreprisePrestataireBl();
    this.route.params.subscribe(params => {
      this.$item = params['task'];
    });
  }

  private getTaskLabel(step: string): string {
    return this.dto.GetLabelTask(step);
  }

  goToCorbeille(param: any): void {
    // Emission d'un événement pour rafraîchir la liste des tâches
  }

  autocomplete(value: string): void {
    this.hidethis = !value;
    if (!value) return;

    this.filterActor = this.$listActor.filter((actor:any) => {
      const af = actor.nom;
      return af && af.toLowerCase().includes(value.toLowerCase());
    });
  }

  fillAutoTextbox(value: any): void {
    this.actor = value;
    this.$item.variables.technicien = value.login;
    this.hidethis = true;
  }

  private toCamelWord(word: string): string {
    return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
  }

  regularisation($item: any): void {
    this.modalRef = this.modalService.open(SpeRegularisationComponent,
      {
        centered: true,
        backdrop: 'static',
        size: 'xl',
        windowClass: 'ping-box'
      });
    //this.dlg = this.frmSpeRegularisation.Show($item);
    this.dlg.result.then(
      (response:any) => { /* Marquer comme lue */ },
      () => { /* Ne rien faire */ }
    );
  }

  heureNegative($item: any): void {
    this.modalRef = this.modalService.open(SpeHeureNegativeComponent,
      {
        centered: true,
        backdrop: 'static',
        size: 'xl',
        windowClass: 'ping-box'
      });
    //this.dlg = this.frmSpeHeureNegative.Show($item);
    this.dlg.result.then(
      (response:any) => { /* Marquer comme lue */ },
      () => { /* Ne rien faire */ }
    );
  }

  accounting($item: any): void {
    this.modalRef = this.modalService.open(SpeAccountingComponent,
      {
        centered: true,
        backdrop: 'static',
        size: 'xl',
        windowClass: 'ping-box'
      });
    //this.dlg = this.frmSpeAccounting.Show($item);
    this.dlg.result.then(
      (response:any) => { /* Marquer comme lue */ },
      () => { /* Ne rien faire */ }
    );
  }

  deconnexion($item: any): void {
    this.modalRef = this.modalService.open(SpeDeconnexionComponent,
      {
        centered: true,
        backdrop: 'static',
        size: 'xl',
        windowClass: 'ping-box'
      });
    //this.dlg = this.frmSpeDeconnexion.Show($item);
    this.dlg.result.then(
      (response:any) => { /* Marquer comme lue */ },
      () => { /* Ne rien faire */ }
    );
  }

  genererOT($item: any): void {
    let params : any = {};
    //const params = new this.commonUtilities.RequestSw(0, 0, false, null, null, false, null, null, true);
    params.ficheMaintenanceOT = {
      nomClientOT: $item.variables.nomClient,
      contactClientOT: $item.variables.telephone1 || ' ',
      loginClientOT: $item.variables.loginClient || ' ',
      emailClientOT: $item.variables.loginClient || ' ',
      formuleOT: $item.variables.offre || ' ',
      adresseGeographiqueOT: $item.variables.ville || ' ',
      ndOT: $item.variables.nd || ' ',
      portOT: $item.variables.port || ' ',
      neOT: $item.variables.NE || ' ',
      transportOT: $item.variables.transport || ' ',
      distributionOT: $item.variables.distribution || ' ',
      repartiteurOT: $item.variables.repartiteur || ' ',
      srOT: $item.variables.sr || ' ',
      apTransportOT: $item.variables.APTransport || ' ',
      apDistributionOT: $item.variables.APDistribution || ' ',
      adresseMacOT: $item.variables.mac || ' ',
      snOT: $item.variables.sn || ' ',
      couleurPbOT: this.toCamelWord($item.variables.pb_color) || ' ',
      couleurCbOT: this.toCamelWord($item.variables.cb_color) || ' ',
      couleurPtoOT: this.toCamelWord($item.variables.pto_color) || ' ',
      cbOT: $item.variables.cb || ' ',
      ptoOT: $item.variables.pto || ' ',
      jarretiereOT: $item.variables.jarretiere || ' ',
      nomTiroirDistributionOT: $item.variables.pd_nom_tiroir || ' ',
      referenceOltOT: $item.variables.objectName || ' ',
      typeSroOT: $item.variables.pd_typ || ' ',
      nomSroOT: $item.variables.pd_nom || ' ',
      nomTiroirTransportOT: $item.variables.pd_nom_tiroir || ' ',
      plotTransportOT: $item.variables.plotTransport || ' ',
      plotDistributionOT: $item.variables.plotDistribution || ' ',
      siteOT: $item.variables.site || ' ',
      nomPbOT: $item.variables.pb_nom || ' ',
      cassetteOT: $item.variables.pb_cassette || ' ',
      fibreOT: $item.variables.pb_fibre || ' ',
      dateExpirationOT: $item.variables.dateExpiration || ' ',
      dateAbonnementOT: $item.variables.dateCommande || ' ',
      dateCreationReclamationsOT: $item.dateCreateDossier || ' ',
      qualificationsNiveauUnOT: $item.variables.qualificationN1 || ' ',
      qualificationsNiveauDeuxOT: $item.variables.qualificationN2 || ' ',
      numeroFicheOT: `OCI/FM/MM/${$item.idDossier}`,
      dateGenerationFicheOT: (new Date()).toLocaleString().replace("à", "")
    };

    switch ($item.variables.technologie) {
      case "ADSL":
        this.apiMflow.printFicheMaintenanceSAVOT({ request: params });
        break;
      case "FTTH":
        this.apiMflow.printFicheInterventionFtth({ request: params });
        break;
      default:
        break;
    }
  }

  loadRessourcesFibreClient(): void {
    const params = { data: { nd: this.$item.variables.nd }, takeAll: true };
    this.apiMflow.getInfoTechniqueFTTH({ request: params }).subscribe((response:any) => {
      if (!response.hasError) {
        const ressources = { ...response.jointExternItems[0] };
        if (!this.commonUtilities.isNullOrEmptyValue(response.zoneCode))
          this.$item.variables.nro = response.zoneCode;

        if (!this.commonUtilities.isNullOrEmptyValue(ressources.quartier))
          this.$item.variables.quartier = ressources.quartier;
        // ... (mapping other variables as in original code)
      }
    });
  }

  onChangePrestataire(): void {
    if (this.commonUtilities.isNullOrEmptyValue(this.zoneClient)) {
      this.$item.variables.unite = `Role_FTTH_Technicien_${this.$item.variables.SEGMENT_MARCHE}_${this.$item.variables.prestataire}`;
      this.$item.variables.chefZone = `Role_FTTH_Responsable_Zone_${this.$item.variables.SEGMENT_MARCHE}_${this.$item.variables.prestataire}`;
    }
  }
}
