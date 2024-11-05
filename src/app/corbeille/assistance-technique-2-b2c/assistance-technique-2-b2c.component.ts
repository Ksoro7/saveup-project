
import { Component, OnInit } from '@angular/core';
import { CommonUtilitiesService } from 'src/app/shared/services/common-utilities.service';
import { DtoServicesService } from 'src/app/shared/services/dto.service';
import { ActivatedRoute, Router } from '@angular/router';
import { SecurityService } from 'src/app/shared/services/security.service';
import Swal from 'sweetalert2';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { SpeRadiusInformationsComponent } from 'src/app/shared/modals/spe-radius-informations/spe-radius-informations.component';
import { SpeRadiusLogsComponent } from 'src/app/shared/modals/spe-radius-logs/spe-radius-logs.component';
import { SpeRadiusPasswordComponent } from 'src/app/shared/modals/spe-radius-password/spe-radius-password.component';
import { SpeAccountingComponent } from 'src/app/shared/modals/spe-accounting/spe-accounting.component';
import { SpeMessagerieTestComponent } from 'src/app/shared/modals/spe-messagerie-test/spe-messagerie-test.component';
import { SpeMessageriePasswordComponent } from 'src/app/shared/modals/spe-messagerie-password/spe-messagerie-password.component';
import { ApiEngineServices, ApiMFlowService } from 'src/app/shared/services/rest-api.service';
@Component({
  selector: 'app-assistance-technique-2-b2c',
  templateUrl: './assistance-technique-2-b2c.component.html',
  styleUrls: ['./assistance-technique-2-b2c.component.scss']
})
export class AssistanceTechnique2B2cComponent implements OnInit {
  dlg: any = null;
  zoneClient: any = null;
  listEntreprisePrestataire: any;
  listEntreprisePrestataireBl: any;
  item: any;
  route: any
  modalRef: any;
  cg: any;
  constructor(
    private commonUtilities: CommonUtilitiesService,
    private dto: DtoServicesService,
    private router: Router,
    private security: SecurityService,
    private modalService: NgbModal,
    private apiMflow: ApiMFlowService,
    private apiEngineService: ApiEngineServices

  ) {
    // Receive params
    this.route.params.subscribe((params: any) => {
      this.item = params.task;
    });
  }

  ngOnInit() {
    this.listEntreprisePrestataire = this.commonUtilities.listEntreprisePrestataire();
    this.listEntreprisePrestataireBl = this.commonUtilities.listEntreprisePrestataireBl();
    this.loadActorByRole();
  }
  getTaskLabel(step: string) {
    return this.dto.GetLabelTask(step);
  }

  goToCorbeille() {
    // Broadcasting a refresh event (to be implemented)
  }

  radiusInformation(item: any) {
    this.modalRef = this.modalService.open(SpeRadiusInformationsComponent,
      {
        centered: true,
        backdrop: 'static',
        size: 'xl',
        windowClass: 'ping-box'
      });
    //this.dlg = this.frmSpeRadiusInformations.show(item);
    this.dlg.then((response: any) => {
      // Handle response
    }, () => { });
  }

  radiusLogs(item: any) {
    this.modalRef = this.modalService.open(SpeRadiusLogsComponent,
      {
        centered: true,
        backdrop: 'static',
        size: 'xl',
        windowClass: 'ping-box'
      });
    //this.dlg = this.frmSpeRadiusLogs.show(item);
    this.dlg.then((response: any) => {
      // Handle response
    }, () => { });
  }
  updateRadiusPassword(item: any) {
    this.modalRef = this.modalService.open(SpeRadiusPasswordComponent,
      {
        centered: true,
        backdrop: 'static',
        size: 'xl',
        windowClass: 'ping-box'
      });
    //this.dlg = this.frmSpeRadiusPassword.show(item);
    this.dlg.then((response: any) => {
      this.item.variables.password = response;
    }, () => { });
  }

  accounting(item: any) {
    this.modalRef = this.modalService.open(SpeAccountingComponent,
      {
        centered: true,
        backdrop: 'static',
        size: 'xl',
        windowClass: 'ping-box'
      });
    //this.dlg = this.frmSpeAccounting.show(item);
    this.dlg.then((response: any) => {
      // Handle response
    }, () => { });
  }

  messagerieTest(item: any) {
    this.modalRef = this.modalService.open(SpeMessagerieTestComponent,
      {
        centered: true,
        backdrop: 'static',
        size: 'xl',
        windowClass: 'ping-box'
      });
    //this.dlg = this.frmSpeMessagerieTest.show(item);
    this.dlg.then((response: any) => {
      // Handle response
    }, () => { });
  }

  updateMessageriePassword(item: any) {
    this.modalRef = this.modalService.open(SpeMessageriePasswordComponent,
      {
        centered: true,
        backdrop: 'static',
        size: 'xl',
        windowClass: 'ping-box'
      });
    //this.dlg = this.frmSpeMessageriePasswordUpdate.show(item);
    this.dlg.then((response: any) => {
      // Handle response
    }, () => { });
  }

  onChangePrestataire() {
    if (this.commonUtilities.isNullOrEmptyValue(this.zoneClient)) {
      if (this.item.variables.prestataire === "cic") {
        this.item.variables.unite = "Role_FTTH_Technicien_" + this.item.variables.SEGMENT_MARCHE;
        this.item.variables.chefZone = "Role_FTTH_Responsable_Zone_" + this.item.variables.SEGMENT_MARCHE;
      } else {
        this.item.variables.unite = "Role_FTTH_Technicien_" + this.item.variables.SEGMENT_MARCHE + "_" + this.item.variables.prestataire;
        this.item.variables.chefZone = "Role_FTTH_Responsable_Zone_" + this.item.variables.SEGMENT_MARCHE + "_" + this.item.variables.prestataire;
      }
    } else {
      this.item.variables.unite = "Role_FTTH_Technicien_" + this.item.variables.SEGMENT_MARCHE + "_" + this.item.variables.prestataire + this.zoneClient;
      this.item.variables.chefZone = "Role_FTTH_Responsable_Zone_" + this.item.variables.SEGMENT_MARCHE + "_" + this.item.variables.prestataire + this.zoneClient;
    }
    this.item.variables.prestataire = this.item.variables.prestataire.toUpperCase();
  }
  loadCauseGenerale() {
    const params = { tag: "smc" };
    this.apiMflow.listCausesGles2({ request: params }).subscribe((response: any) => {
      if (response) {
        if (this.commonUtilities.transResponse(response)) {
          // Assuming `cg` is a property of the component
          this.cg = JSON.parse(JSON.stringify(response));
        } else {
          Swal.fire('Information', "Echec chargement cause générale", 'info');
        }
      }
    }, (error: any) => { });
  }

  loadActorByRole() {
    let params: any = {};
    //const params = new this.commonUtilities.RequestSw(0, 0, false, null, null, false, null, null, true);
    params.role = "Role_FTTH_Entreprise_Prestataire";
    this.apiEngineService.getListActorByRole({ request: params }).subscribe((response: any) => {
      if (!response.hasError && !response.hasCustomError) {
        this.listEntreprisePrestataire = JSON.parse(JSON.stringify(response.listActor));
      }
      this.loadCauseGenerale();
    }, (error: any) => { });
  }
  submit(item: any) {
    Swal.fire({
      title: 'Confirmation',
      text: "Voulez-vous exécuter cette condition de service ?",
      icon: 'info',
      showCancelButton: true,
    }).then(result => {
      if (result.isConfirmed) {
        let params: any = {};
        //const params = new this.commonUtilities.RequestSw(0, 0, false, null, null, true, null, "Tâche validée avec succès", true);
        params.taskItem = JSON.parse(JSON.stringify(item));
        params.commentaire = {
          title: this.getTaskLabel(item.etape),
          content: item.commentaire,
        };
        this.apiEngineService.submitTask({ request: params }).subscribe((response: any) => {
          if (!response.hasError && !response.hasCustomError) {
            if (!this.commonUtilities.isNullOrEmptyValue(this.item.variables.idGestionRdv)) {
              this.updateStateRdv("", this.item.variables.idGestionRdv);
            }
            this.goToCorbeille();
          }
        }, (error: any) => { });
      }
    });
  }

  unlock(item: any) {
    Swal.fire({
      title: 'Confirmation',
      text: "Voulez-vous libérer cette tâche ?",
      icon: 'info',
      showCancelButton: true,
    }).then(result => {
      if (result.isConfirmed) {
        let params: any = {};
        //const params = new this.commonUtilities.RequestSw(0, 0, false, null, null, true, null, "Tâche libérée avec succès", true);
        params.taskItem = JSON.parse(JSON.stringify(item));
        this.apiEngineService.unlockTask({ request: params }).subscribe((response: any) => {
          if (!response.hasError && !response.hasCustomError) {
            this.goToCorbeille();
          }
        }, (error: any) => { });
      }
    });
  }


  updateStateRdv(stateId: string, idGestionRdv: number) {
    
      this.apiMflow.updateGestionRdv({
        request: {
          serviceLibelle: "Planification de rendez-vous d'une demande",
          isSimpleLoading: false,
          user: "1",
          workcaseData: [
            {
              id: idGestionRdv,
              pilotageInterventionStatusCode: "close",
              rdvStatusId: stateId
            }
          ]
        }
      }).subscribe({
        next: (response: any) => {
          if (!response.hasError) {
            return "800";
          } else {
            Swal.fire({
              title: "Information",
              text: "Erreur lors de la mise à jour du rendez-vous, merci de notifier l'administrateur !",
              icon: "info",
              confirmButtonText: "OK",
              allowOutsideClick: false
            });
            return "900";
          }
        },
        error: (error: any) => {
          console.error("Erreur lors de la mise à jour du rendez-vous :", error);
          return "900";
        }
      })
  }
}