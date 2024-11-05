import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import Swal from 'sweetalert2';
import { SecurityService } from 'src/app/shared/services/security.service';
import { DtoServicesService } from 'src/app/shared/services/dto.service';
import { CommonUtilitiesService } from 'src/app/shared/services/common-utilities.service';
import { ApiEngineServices, ApiMFlowService } from 'src/app/shared/services/rest-api.service';
import { SpeRadiusInformationsComponent } from 'src/app/shared/modals/spe-radius-informations/spe-radius-informations.component';
import { SpeRadiusLogsComponent } from 'src/app/shared/modals/spe-radius-logs/spe-radius-logs.component';
import { SpeRadiusPasswordComponent } from 'src/app/shared/modals/spe-radius-password/spe-radius-password.component';
import { SpeDeconnexionComponent } from 'src/app/shared/modals/spe-deconnexion/spe-deconnexion.component';
import { SpeRegularisationComponent } from 'src/app/shared/modals/spe-regularisation/spe-regularisation.component';
import { SpeAccountingComponent } from 'src/app/shared/modals/spe-accounting/spe-accounting.component';
import { SpeMessagerieTestComponent } from 'src/app/shared/modals/spe-messagerie-test/spe-messagerie-test.component';
import { SpeMessageriePasswordComponent } from 'src/app/shared/modals/spe-messagerie-password/spe-messagerie-password.component';
@Component({
  selector: 'app-reception-ma-box-orange',
  templateUrl: './reception-ma-box-orange.component.html',
  styleUrls: ['./reception-ma-box-orange.component.scss']
})
export class ReceptionMaBoxOrangeComponent implements OnInit{
  public $item: any;
  public qualif1: any[] = [];
  public qualif2: any[] = [];
  private dlg: any;
  private qt: any = {};
  modalRef: any;

  constructor(
    private route: ActivatedRoute,
    private commonUtilities: CommonUtilitiesService,
    private dto: DtoServicesService,
    private security: SecurityService,
    private modalService: NgbModal,
    private apiMflow : ApiMFlowService,
    private apiEngineService : ApiEngineServices
  ) {}
  ngOnInit(): void {
    const item = this.route.snapshot.paramMap.get('item');
    if (item) {
      this.$item = JSON.parse(item);
      this.$item.variables.cndService = null;
      this.loadInfoQualificatif();
      this.$item.listeResolu = this.commonUtilities.statutResolu();
    }
  }

  private getTaskLabel(step: any): string {
    return this.dto.GetLabelTask(step);
  }

  private goToCorbeille(param?: any): void {
    // Implémentation pour rafraîchir la liste des tâches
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
    this.dlg.result.then((response :any)=> {}, () => {});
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
    this.dlg.result.then((response:any)=> {}, () => {});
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
    this.dlg.result.then((response:any) => {
      this.$item.variables.password = response;
    }, () => {});
  }

  $deconnexion($item: any): void {
    this.modalRef = this.modalService.open(SpeDeconnexionComponent,
      {
        centered: true,
        backdrop: 'static',
        size: 'xl',
        windowClass: 'ping-box'
      });
    //this.dlg = this.frmSpeDeconnexion.Show($item);
    this.dlg.result.then((response :any)=> {}, () => {});
  }
  $regularisation($item: any): void {
    this.modalRef = this.modalService.open(SpeRegularisationComponent,
      {
        centered: true,
        backdrop: 'static',
        size: 'xl',
        windowClass: 'ping-box'
      });
    //this.dlg = this.frmSpeRegularisation.Show($item);
    this.dlg.result.then((response:any) => {}, () => {});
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
    this.dlg.result.then((response :any)=> {}, () => {});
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
    this.dlg.result.then((response:any) => {}, () => {});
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
    this.dlg.result.then((response:any) => {}, () => {});
  }
  loadInfoQualificatif(): void {
    const params = null;
    this.apiMflow.getparamQualificatif({ request: params }).subscribe((response:any)=> {
      if (response && this.commonUtilities.transResponse(response)) {
        this.qualif1 = response;
      } else {
        Swal.fire('Information', 'Échec récupération Qualificatif!', 'info');
      }
    });
  }

  onChangeQualificatif(value: any): void {
    this.$item.variables.qualificationN1 = value.libelle;
    this.loadInfoQualificatif2(value);
  }

  onChangeQualificatif2(value: any): void {
    this.$item.variables.qualificationN2 = value.q2;
    this.$item.variables.cndService = value.assign;
  }
  loadInfoQualificatif2(value: any): void {
    const infoQualifParams2: any = { q1: value.id };
    switch (this.$item.variables.technologie) {
      case 'ADSL':
        infoQualifParams2.workflow = 'sav-adsl';
        break;
      case 'FTTH':
        infoQualifParams2.workflow = 'sav-ftth';
        break;
      case 'LTE':
        infoQualifParams2.workflow = 'sav-wimax';
        break;
      default:
    }
    this.apiMflow.getlistQualificatif2ByTechno({ request: infoQualifParams2 }).subscribe((response:any) => {
      if (response && this.commonUtilities.transResponse(response)) {
        this.qualif2 = response;
      } else {
        Swal.fire('Information', 'Échec récupération Qualificatif N2', 'info');
      }
    });
  }
  $submit($item: any): void {
    Swal.fire({
      title: 'Confirmation',
      text: 'Voulez-vous exécuter cette condition de service ?',
      icon: 'info',
      showCancelButton: true,
      confirmButtonText: 'Oui',
      cancelButtonText: 'Non'
    }).then(result => {
      if (result.isConfirmed) {
        let params : any = {};
        //const params = new this.commonUtilities.RequestSw(0, 0, false, null, null, true, null, 'Tâche validée avec succès', true);
        params.taskItem = { ...$item };
        params.commentaire = new this.dto.Commentaire();
        params.commentaire.title = this.getTaskLabel($item.etape);
        params.commentaire.content = $item.commentaire;

        this.apiEngineService.submitTask({ request: params }).subscribe((response:any) => {
          if (!response.hasError && !response.hasCustomError) {
            this.goToCorbeille();
          }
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
      cancelButtonText: 'Non'
    }).then(result => {
      if (result.isConfirmed) {
        let params : any = {};
        //const params = new this.commonUtilities.RequestSw(0, 0, false, null, null, true, null, 'Tâche libérée avec succès', true);
        params.taskItem = { ...$item };
        this.apiEngineService.unlockTask({ request: params }).subscribe((response:any) => {
          if (!response.hasError && !response.hasCustomError) {
            this.goToCorbeille();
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
    params.commentaire.title = this.getTaskLabel($item.etape);
    params.commentaire.content = $item.commentaire;

    this.apiEngineService.saveTask({ request: params }).subscribe((response:any) => {
      if (!response.hasError && !response.hasCustomError) {
        this.goToCorbeille('save');
      }
    });
  }
}
