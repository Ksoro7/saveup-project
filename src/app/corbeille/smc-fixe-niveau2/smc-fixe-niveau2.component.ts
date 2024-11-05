import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonUtilitiesService } from 'src/app/shared/services/common-utilities.service';
import { DtoServicesService } from 'src/app/shared/services/dto.service';
import { ActivatedRoute, Router } from '@angular/router';
import { SecurityService } from 'src/app/shared/services/security.service';
import Swal from 'sweetalert2';
import { ApiEngineServices } from 'src/app/shared/services/rest-api.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { SpeRadiusLogsComponent } from 'src/app/shared/modals/spe-radius-logs/spe-radius-logs.component';
import { SpeRadiusInformationsComponent } from 'src/app/shared/modals/spe-radius-informations/spe-radius-informations.component';
import { SpeRadiusPasswordComponent } from 'src/app/shared/modals/spe-radius-password/spe-radius-password.component';
import { SpeAccountingComponent } from 'src/app/shared/modals/spe-accounting/spe-accounting.component';
import { SpeMessagerieTestComponent } from 'src/app/shared/modals/spe-messagerie-test/spe-messagerie-test.component';
import { SpeMessageriePasswordComponent } from 'src/app/shared/modals/spe-messagerie-password/spe-messagerie-password.component';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-smc-fixe-niveau2',
  templateUrl: './smc-fixe-niveau2.component.html',
  styleUrls: ['./smc-fixe-niveau2.component.scss']
})
export class SmcFixeNiveau2Component implements OnInit, OnDestroy {
  public $item: any; // Contenu de la tâche
  public listEntreprisePrestataire!: any[];
  public listEntreprisePrestataireBl!: any[];
  private dlg: any = null;
  private zoneClient: any = null;
  modalRef: any;
  

  constructor(
    private commonUtilities: CommonUtilitiesService,
    private dto: DtoServicesService,
    private apiEngineServce: ApiEngineServices,
    private route: ActivatedRoute,
    private router: Router,
    private security: SecurityService,
    private toastr: ToastrService,
    private modalService: NgbModal
  ) {}

  ngOnInit(): void {
    this.listEntreprisePrestataire = this.commonUtilities.listEntreprisePrestataire();
    this.listEntreprisePrestataireBl = this.commonUtilities.listEntreprisePrestataireBl();
    
    // Récupérer les paramètres de la route
    this.route.params.subscribe(params => {
      this.$item = params['task']; 
    });

    // Charger les entreprises prestataires
    this.loadActorByRole();
  }

  // Récupérer l'étiquette de la tâche
  private getTaskLabel(step: any): string {
    return this.dto.GetLabelTask(step);
  }

  // Aller à la corbeille
  private goToCorbeille(param: any): void {
    // Logique pour aller à la corbeille
  }

  // Autres méthodes pour gérer les tâches
  public radiusInformation($item: any): void {
    this.modalRef = this.modalService.open(SpeRadiusInformationsComponent,
      {
        centered: true,
        backdrop: 'static',
        size: 'xl',
        windowClass: 'ping-box'
      });
    //this.dlg = this.frmSpeRadiusInformations.Show($item);
    this.handleDialogResult(this.dlg);
  }

  public radiusLogs($item: any): void {
    this.modalRef = this.modalService.open(SpeRadiusLogsComponent,
      {
        centered: true,
        backdrop: 'static',
        size: 'xl',
        windowClass: 'ping-box'
      });
    //this.dlg = this.frmSpeRadiusLogs.Show($item);
    this.handleDialogResult(this.dlg);
  }

  public updateRadiusPass($item: any): void {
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
    });
  }

  public accounting($item: any): void {
    this.modalRef = this.modalService.open(SpeAccountingComponent,
      {
        centered: true,
        backdrop: 'static',
        size: 'xl',
        windowClass: 'ping-box'
      });
    //this.dlg = this.frmSpeAccounting.Show($item);
    this.handleDialogResult(this.dlg);
  }

  public messagerieTest($item: any): void {
    this.modalRef = this.modalService.open(SpeMessagerieTestComponent,
      {
        centered: true,
        backdrop: 'static',
        size: 'xl',
        windowClass: 'ping-box'
      });
    //this.dlg = this.frmSpeMessagerieTest.Show($item);
    this.handleDialogResult(this.dlg);
  }

  public updateMessageriePass($item: any): void {
    this.modalRef = this.modalService.open(SpeMessageriePasswordComponent,
      {
        centered: true,
        backdrop: 'static',
        size: 'xl',
        windowClass: 'ping-box'
      });
    //this.dlg = this.frmSpeMessageriePasswordUpdate.Show($item);
    this.handleDialogResult(this.dlg);
  }

  private handleDialogResult(dlg: any): void {
    dlg.result.then((response: any) => {
      // Logique à exécuter si le résultat est positif
    }).catch(() => {
      // Ne rien faire si annulé
    });
  }

  ngOnDestroy(): void {
    // Nettoyer les ressources si nécessaire
  }

  // Autres méthodes pour changer les prestataires
  public onChangePrestataire(value: any): void {
    if (this.commonUtilities.objectIsNull(value)) {
      this.$item.variables.prestataire = value.login;
      if (this.commonUtilities.isNullOrEmptyValue(this.zoneClient)) {
        if (this.$item.variables.prestataire === "cic") {
          this.$item.variables.unite = `Role_FTTH_Technicien_${this.$item.variables.SEGMENT_MARCHE}`;
          this.$item.variables.chefZone = `Role_FTTH_Responsable_Zone_${this.$item.variables.SEGMENT_MARCHE}`;
        } else {
          this.$item.variables.unite = `Role_FTTH_Technicien_${this.$item.variables.SEGMENT_MARCHE}_${this.$item.variables.prestataire}`;
          this.$item.variables.chefZone = `Role_FTTH_Responsable_Zone_${this.$item.variables.SEGMENT_MARCHE}_${this.$item.variables.prestataire}`;
        }
      } else {
        this.$item.variables.unite = `Role_FTTH_Technicien_${this.$item.variables.SEGMENT_MARCHE}_${this.$item.variables.prestataire}${this.zoneClient}`;
        this.$item.variables.chefZone = `Role_FTTH_Responsable_Zone_${this.$item.variables.SEGMENT_MARCHE}_${this.$item.variables.prestataire}${this.zoneClient}`;
      }

      if (!this.commonUtilities.isNullOrEmptyValue(this.$item.variables.prestataire)) {
        this.$item.variables.prestataire = this.$item.variables.prestataire.toUpperCase();
      }
    }
  }

  public onChangePrestataireBL(value: any): void {
    if (this.commonUtilities.objectIsNull(value)) {
      this.$item.variables.entreprisePrestataireBl = value.login;
      if (this.commonUtilities.isNullOrEmptyValue(this.zoneClient)) {
        if (this.$item.variables.entreprisePrestataireBl === "cic") {
          this.$item.variables.blFibre = "Role_SAV_AFL_BoucleLocale_Fibre";
          this.$item.variables.uniteBl = "Role_SAV_AFL_Technicien_BL_Fibre";
        } else {
          this.$item.variables.blFibre = `Role_SAV_AFL_BoucleLocale_Fibre_${this.$item.variables.entreprisePrestataireBl}`;
          this.$item.variables.uniteBl = `Role_SAV_AFL_Technicien_BL_Fibre_${this.$item.variables.entreprisePrestataireBl}`;
        }
      } else {
        this.$item.variables.blFibre = `Role_SAV_AFL_BoucleLocale_Fibre_${this.$item.variables.entreprisePrestataireBl}${this.zoneClient}`;
        this.$item.variables.uniteBl = `Role_SAV_AFL_Technicien_BL_Fibre_${this.$item.variables.entreprisePrestataireBl}${this.zoneClient}`;
      }

      if (!this.commonUtilities.isNullOrEmptyValue(this.$item.variables.entreprisePrestataireBl)) {
        this.$item.variables.entreprisePrestataireBl = this.$item.variables.entreprisePrestataireBl.toUpperCase();
      }
    }
  }

  // Charger la liste des entreprises prestataires
  private loadActorByRole(): void {
    let params : any = {};
    //const params = this.commonUtilities.createRequestSw(0, 0, false, null, null, false, null, null, true);
    params.role = "Role_FTTH_Entreprise_Prestataire";

    this.apiEngineServce.getListActorByRole({ request: params }).subscribe((response:any) => {
      if (!response.hasError && !response.hasCustomError) {
        this.listEntreprisePrestataire = [...response.listActor];
      }
      this.loadCauseGenerale();
    });
  }

  // Soumettre
  public submit($item: any): void {
    Swal.fire({
      title: 'Confirmation',
      text: "Voulez-vous exécuter cette condition de service ?",
      icon: 'info',
      showCancelButton: true,
      confirmButtonText: 'Oui',
      cancelButtonText: 'Non'
    }).then(result => {
      if (result.isConfirmed) {
        let params : any = {};
        //const params = this.commonUtilities.createRequestSw(0, 0, false, null, null, true, null, "Tâche validée avec succès", true);
        if (!this.commonUtilities.isNullOrEmptyValue($item.resolu)) {
          $item.variables.resolu = $item.resolu.value;
        }

        params.taskItem = { ...$item };
        params.commentaire = new this.dto.Commentaire();
        params.commentaire.title = this.getTaskLabel($item.etape);
        params.commentaire.content = $item.commentaire;

        this.apiEngineServce.submitTask({ request: params }).subscribe(resp => {
          if (resp.hasError || resp.hasCustomError) {
            //this.commonUtilities.alertMessageError("Echec de l'exécution !");
            this.toastr.error("Echec de l'exécution !")
          } else {
            this.toastr.success("Tâche validée avec succès !")
            //this.commonUtilities.alertMessageSuccess("Tâche validée avec succès !");
    
            this.router.navigate(['/home']);
          }
        });
      }
    });
  }

  // Charger la cause générale
  private loadCauseGenerale(): void {
    let params : any = {};
   // const params = this.commonUtilities.createRequestSw(0, 0, false, null, null, false, null, null, true);
    params.role = "Role_FTTH_Entreprise_Prestataire_BL";

    this.apiEngineServce.getListActorByRole({ request: params }).subscribe((response:any) => {
      if (!response.hasError && !response.hasCustomError) {
        this.listEntreprisePrestataireBl = [...response.listActor];
      }
    });
  }
}
