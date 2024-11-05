import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonUtilitiesService } from 'src/app/shared/services/common-utilities.service';
import { DtoServicesService } from 'src/app/shared/services/dto.service';
import { SecurityService } from 'src/app/shared/services/security.service';
import { ApiEngineServices } from 'src/app/shared/services/rest-api.service';
import Swal from 'sweetalert2';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { SpeRadiusLogsComponent } from 'src/app/shared/modals/spe-radius-logs/spe-radius-logs.component';
import { SpeRadiusPasswordComponent } from 'src/app/shared/modals/spe-radius-password/spe-radius-password.component';
import { SpeDeconnexionComponent } from 'src/app/shared/modals/spe-deconnexion/spe-deconnexion.component';
import { SpeRegularisationComponent } from 'src/app/shared/modals/spe-regularisation/spe-regularisation.component';
import { SpeAccountingComponent } from 'src/app/shared/modals/spe-accounting/spe-accounting.component';
import { SpeMessageriePasswordComponent } from 'src/app/shared/modals/spe-messagerie-password/spe-messagerie-password.component';
@Component({
  selector: 'app-assistance-niveau2',
  templateUrl: './assistance-niveau2.component.html',
  styleUrls: ['./assistance-niveau2.component.scss']
})
export class AssistanceNiveau2Component implements OnInit {
  $item: any;
  private dlg: any = null;
  modalRef: any;
  constructor(
    private commonUtilities: CommonUtilitiesService,
    private dto: DtoServicesService,
    private route: ActivatedRoute,
    private security: SecurityService,
    private apiEngineService : ApiEngineServices,
    private modalService: NgbModal
  ) {}
  ngOnInit(): void {
    const item = this.route.snapshot.paramMap.get('item');
    if (item && !this.commonUtilities.isNullOrEmptyValue(item)) {
      this.$item = JSON.parse(item);
      this.$item.variables.cndService = null;
      this.$item.listeResolu = this.commonUtilities.statutResolu();
    }
  }

  $getTaskLabel(step: string): string {
    return this.dto.GetLabelTask(step);
  }

  $goToCorbeille(param?: string): void {
    // Émettre un événement pour rafraîchir la liste des tâches
  }


  $radiusInformation($item: any): void {
    // this.dlg = this.frmSpeRadiusInformations.Show($item);
    this.modalRef = this.modalService.open(
      {
        centered: true,
        backdrop: 'static',
        size: 'xl',
        windowClass: 'ping-box'
      });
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
    //this.dlg = this.SpeRadiusLogs.Show($item);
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
  $deconnexion($item: any): void {
    this.modalRef = this.modalService.open(SpeDeconnexionComponent,
      {
        centered: true,
        backdrop: 'static',
        size: 'xl',
        windowClass: 'ping-box'
      });
    //this.dlg = this.frmSpeDeconnexion.Show($item);
    this.dlg.result.then(() => {}, () => {});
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
    this.dlg.result.then(() => {}, () => {});
  }

  $accounting($item: any): void {
    this.modalRef = this.modalService.open(SpeAccountingComponent,
      {
        centered: true,
        backdrop: 'static',
        size: 'xl',
        windowClass: 'ping-box'
      });
    //this.dlg = this.frmSpeAccounting.Show($item);
    this.dlg.result.then(() => {}, () => {});
  }

  $messagerieTest($item: any): void {
    this.modalRef = this.modalService.open(SpeMessageriePasswordComponent,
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

  $submit($item: any): void {
    Swal.fire({
      title: 'Confirmation',
      text: "Voulez-vous exécuter cette condition de service ?",
      icon: 'info',
      showCancelButton: true,
      confirmButtonText: 'Oui',
      cancelButtonText: 'Non',
      allowOutsideClick: false
    }).then(result => {
      if (result.isConfirmed) {
        let params : any = {};
        //const params = new this.commonUtilities.RequestSw(0, 0, false, null, null, true, null, "Tâche validée avec succès", true);
        if (!this.commonUtilities.isNullOrEmptyValue($item.resolu)) {
          $item.variables.resolu = $item.resolu.value;
        }
        params.taskItem = { ...$item };
        params.commentaire = new this.dto.Commentaire();
        params.commentaire.title = this.$getTaskLabel($item.etape);
        params.commentaire.content = $item.commentaire;

        this.apiEngineService.submitTask({ request: params }).subscribe((response:any) => {
          if (!response.hasError && !response.hasCustomError) {
            this.$goToCorbeille();
          }
        });
      }
    });
  }
  $unlock($item: any): void {
    Swal.fire({
      title: 'Confirmation',
      text: "Voulez-vous libérer cette tâche ?",
      icon: 'info',
      showCancelButton: true,
      confirmButtonText: 'Oui',
      cancelButtonText: 'Non',
      allowOutsideClick: false
    }).then(result => {
      if (result.isConfirmed) {
        let params : any = {};
        //const params = new this.commonUtilities.RequestSw(0, 0, false, null, null, true, null, "Tâche libérée avec succès", true);
        params.taskItem = { ...$item };

        this.apiEngineService.unlockTask({ request: params }).subscribe((response:any) => {
          if (!response.hasError && !response.hasCustomError) {
            this.$goToCorbeille();
          }
        });
      }
    });
  }
  $save($item: any): void {
    let params : any = {};
    //const params = new this.commonUtilities.RequestSw(0, 0, false, null, null, true, null, "Tâche sauvegardée avec succès", true);
    params.taskItem = { ...$item };
    params.commentaire = new this.dto.Commentaire();
    params.commentaire.title = this.$getTaskLabel($item.etape);
    params.commentaire.content = $item.commentaire;

    this.apiEngineService.saveTask({ request: params }).subscribe((response:any) => {
      if (!response.hasError && !response.hasCustomError) {
        this.$goToCorbeille("save");
      }
    });
  }
}
