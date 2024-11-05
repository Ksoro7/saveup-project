import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonUtilitiesService } from 'src/app/shared/services/common-utilities.service';
import { DtoServicesService } from 'src/app/shared/services/dto.service';
import { SecurityService } from 'src/app/shared/services/security.service';
import Swal from 'sweetalert2';
import { ApiEngineServices } from 'src/app/shared/services/rest-api.service';
import { ApiMFlowService } from 'src/app/shared/services/rest-api.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { SpeRadiusInformationsComponent } from 'src/app/shared/modals/spe-radius-informations/spe-radius-informations.component';
import { SpeRadiusLogsComponent } from 'src/app/shared/modals/spe-radius-logs/spe-radius-logs.component';
import { SpeRadiusPasswordComponent } from 'src/app/shared/modals/spe-radius-password/spe-radius-password.component';
import { SpeAccountingComponent } from 'src/app/shared/modals/spe-accounting/spe-accounting.component';
import { SpeMessagerieTestComponent } from 'src/app/shared/modals/spe-messagerie-test/spe-messagerie-test.component';
import { SpeMessageriePasswordComponent } from 'src/app/shared/modals/spe-messagerie-password/spe-messagerie-password.component';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
@Component({
  selector: 'app-assistance-technique-2-b2b',
  templateUrl: './assistance-technique-2-b2b.component.html',
  styleUrls: ['./assistance-technique-2-b2b.component.scss']
})
export class AssistanceTechnique2B2bComponent implements OnInit {
  $item: any;
  dlg: any = null;
  zoneClient: string = '';
  listEntreprisePrestataire: any[];
  listEntreprisePrestataireBl: any[];
  modalRef:any;
  uiForm!: FormGroup

  constructor(
    private commonUtilities: CommonUtilitiesService,
    private dto: DtoServicesService,
    private route: ActivatedRoute,
    private security: SecurityService,
    private apiEngineServce:ApiEngineServices,
    private apiMflow:ApiMFlowService,
    private modalService: NgbModal,
    private fb: FormBuilder
  ) {
    this.listEntreprisePrestataire = this.commonUtilities.listEntreprisePrestataire();
    this.listEntreprisePrestataireBl = this.commonUtilities.listEntreprisePrestataireBl();
  }
  ngOnInit(): void {
    const item = this.route.snapshot.paramMap.get('item');
    if (item && !this.commonUtilities.isNullOrEmptyValue(item)) {
      this.$item = JSON.parse(item);
      this.$item.variables.cndService = null;
      this.$item.variables.chefZone = null;
      this.$item.listeResolu = this.commonUtilities.statutResolu();

      if (this.$item.variables.technologie !== 'LTE') {
        this.loadCauseGenerale();
      }
      this.$item.variables.SEGMENT_MARCHE = (this.$item.variables.typeClient === 'B2B' || this.$item.variables.typeClient === 'ICT') ? 'PRO' : 'B2C';

      if (!this.commonUtilities.isNullOrEmptyValue(this.$item.variables.zoneClient)) {
        this.zoneClient = this.$item.variables.zoneClient.toLowerCase();
        if (["zone1", "zone2", "zone3", "zone4"].includes(this.zoneClient)) {
          this.zoneClient = "";
        }
      }
    }
    this.uiForm = this.fb.group({
      technologie: ['',[Validators.required]],
    })
  }
  $getTaskLabel(step: string): string {
    return this.dto.GetLabelTask(step);
  }

  $goToCorbeille(param?: string): void {
    // Émet un événement pour rafraîchir la liste des tâches
  }

  $radiusInformation($item: any): void {
    this.modalRef = this.modalService.open(SpeRadiusInformationsComponent,
      {
        centered: true,
        backdrop: 'static',
        size: 'xl',
        windowClass: 'ping-box'
      });
    //this.dlg = this.frmSpeRadiusInformations.Show($item);
    this.dlg.result.then(() => {}, () => {});
  }

  $radiusLogs($item: any): void {
    this.modalRef = this.modalService.open(SpeRadiusLogsComponent,
      {
        centered: true,
        backdrop: 'static',
        size: 'xl',
        windowClass: 'ping-box'
      });
    //this.dlg = this.frmSpeRadiusLogs.Show($item);
    this.dlg.result.then(() => {}, () => {});
  }
  $updateRadiusPass($item: any): void {
    this.modalRef = this.modalService.open(SpeRadiusPasswordComponent,
      {
        centered: true,
        backdrop: 'static',
        size: 'xl',
        windowClass: 'ping-box'
      });
    //this.dlg = this.frmSpeRadiusPassword.Show($item);
    this.dlg.result.then((response: any) => {
      this.$item.variables.password = response;
    }, () => {});
  }

  $accounting($item: any): void {
    this.modalRef = this.modalService.open(SpeAccountingComponent,
      {
        centered: true,
        backdrop: 'static',
        size: 'xl',
        windowClass: 'ping-box'
      });
   // this.dlg = this.frmSpeAccounting.Show($item);
    this.dlg.result.then(() => {}, () => {});
  }

  $messagerieTest($item: any): void {
    this.modalRef = this.modalService.open(SpeMessagerieTestComponent,
      {
        centered: true,
        backdrop: 'static',
        size: 'xl',
        windowClass: 'ping-box'
      });
    //this.dlg = this.frmSpeMessagerieTest.Show($item);
    this.dlg.result.then(() => {}, () => {});
  }

  $updateMessageriePass($item: any): void {
    this.modalRef = this.modalService.open(SpeMessageriePasswordComponent,
      {
        centered: true,
        backdrop: 'static',
        size: 'xl',
        windowClass: 'ping-box'
      });
    //this.dlg = this.frmSpeMessageriePasswordUpdate.Show($item);
    this.dlg.result.then(() => {}, () => {});
  }
  onChangePrestataire(): void {
    const prefix = this.$item.variables.SEGMENT_MARCHE;
    if (this.commonUtilities.isNullOrEmptyValue(this.zoneClient)) {
      if (this.$item.variables.prestataire === 'cic') {
        this.$item.variables.unite = `Role_FTTH_Technicien_${prefix}`;
        this.$item.variables.chefZone = `Role_FTTH_Responsable_Zone_${prefix}`;
      } else {
        this.$item.variables.unite = `Role_FTTH_Technicien_${prefix}_${this.$item.variables.prestataire}`;
        this.$item.variables.chefZone = `Role_FTTH_Responsable_Zone_${prefix}_${this.$item.variables.prestataire}`;
      }
    } else {
      this.$item.variables.unite = `Role_FTTH_Technicien_${prefix}_${this.$item.variables.prestataire}${this.zoneClient}`;
      this.$item.variables.chefZone = `Role_FTTH_Responsable_Zone_${prefix}_${this.$item.variables.prestataire}${this.zoneClient}`;
    }
    this.$item.variables.prestataire = this.$item.variables.prestataire.toUpperCase();
  }
  onChangePrestataireBL(): void {
    const suffix = this.zoneClient ? this.zoneClient : '';
    if (this.$item.variables.entreprisePrestataireBl === 'cic') {
      this.$item.variables.blFibre = 'Role_SAV_AFL_BoucleLocale_Fibre';
      this.$item.variables.uniteBl = 'Role_SAV_AFL_Technicien_BL_Fibre';
    } else {
      this.$item.variables.blFibre = `Role_SAV_AFL_BoucleLocale_Fibre_${this.$item.variables.entreprisePrestataireBl}${suffix}`;
      this.$item.variables.uniteBl = `Role_SAV_AFL_Technicien_BL_Fibre_${this.$item.variables.entreprisePrestataireBl}${suffix}`;
    }
  }

  loadCauseGenerale(): void {
    const params = { tag: 'smc' };
    this.apiMflow.listCausesGles2({ request: params }).subscribe((response:any) => {
      if (response && this.commonUtilities.transResponse(response)) {
        this.$item.cg = response;
      } else {
        Swal.fire('Information', 'Echec chargement cause générale', 'info');
      }
    });
  }

  loadCauseSpecifique(libelle: any): void {
    const params: any = { causeGeneral: libelle.id };
    switch (this.$item.variables.technologie) {
      case 'ADSL':
        params.workflow = 'sav-adsl';
        break;
      case 'FTTH':
        params.workflow = 'sav-ftth';
        break;
      default:
        break;
    }

    this.apiMflow.listCausesSpecifiques({ request: params }).subscribe((response:any) => {
      if (response && this.commonUtilities.transResponse(response)) {
        this.$item.cs = response;
      } else {
        Swal.fire('Information', 'Echec Chargement cause Spécifique', 'info');
      }
    });
  }

  updateStateRdv(stateId: string, idGestionRdv: string): Promise<string> {
    return new Promise(resolve => {
      this.apiMflow.updateGestionRdv({
        request: {
          serviceLibelle: "Planification de rendez vous d'une demande",
          isSimpleLoading: false,
          user: '1',
          workcaseData: [{ id: idGestionRdv, pilotageInterventionStatusCode: 'close', rdvStatusId: stateId }]
        }
      }).subscribe((response:any) => {
        if (!response.hasError) {
          resolve('800');
        } else {
          Swal.fire("Information", "Erreur lors de la mise à jour du rendez-vous", 'info');
          resolve('900');
        }
      });
    });
  }

  $submit($item: any): void {
    Swal.fire({
      title: 'Confirmation',
      text: 'Voulez-vous exécuter cette condition de service ?',
      icon: 'info',
      showCancelButton: true,
      confirmButtonText: 'Oui',
      cancelButtonText: 'Non',
      allowOutsideClick: false
    }).then(result => {
      if (result.isConfirmed) {
        let params : any = {};
        //const params = new this.commonUtilities.RequestSw(0, 0, false, null, null, true, null, 'Tâche validée avec succès', true);
        if (!this.commonUtilities.isNullOrEmptyValue($item.resolu)) {
          $item.variables.resolu = $item.resolu.value;
        }

        params.taskItem = { ...$item };
        params.commentaire = new this.dto.Commentaire();
        params.commentaire.title = this.$getTaskLabel($item.etape);
        params.commentaire.content = $item.commentaire;

        this.apiEngineServce.submitTask({ request: params }).subscribe((response :any)=> {
          if (!response.hasError && !response.hasCustomError && this.$item.variables.idGestionRdv) {
            this.updateStateRdv('', this.$item.variables.idGestionRdv);
          }
          this.$goToCorbeille();
        });
      }
    });
  }

  $unlock($item: any): void {
    Swal.fire({
      title: 'Confirmation',
      text: 'Voulez-vous libérer cette tâche ?',
      icon: 'info',
      showCancelButton: true,
      confirmButtonText: 'Oui',
      cancelButtonText: 'Non',
      allowOutsideClick: false
    }).then(result => {
      if (result.isConfirmed) {
        let params : any = {};
        //const params = new this.commonUtilities.RequestSw(0, 0, false, null, null, true, null, 'Tâche libérée avec succès', true);
        params.taskItem = { ...$item };

        this.apiEngineServce.unlockTask({ request: params }).subscribe((response:any)=> {
          if (!response.hasError && !response.hasCustomError) {
            this.$goToCorbeille();
          }
        });
      }
    });
  }

  $save($item: any): void {
    let params : any = {};
    //const params = new this.commonUtilities.RequestSw(0, 0, false, null, null, true, null, 'Tâche sauvegardée avec succès', true);
    params.taskItem = { ...$item };
    params.commentaire = new this.dto.Commentaire();
    params.commentaire.title = this.$getTaskLabel($item.etape);
    params.commentaire.content = $item.commentaire;

    this.apiEngineServce.saveTask({ request: params }).subscribe((response :any)=> {
      if (!response.hasError && !response.hasCustomError) {
        this.$goToCorbeille('save');
      }
    });
  }
}
