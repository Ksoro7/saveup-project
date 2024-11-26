
import { Component, Input, OnInit, OnDestroy } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Subscription } from 'rxjs';
import Swal from 'sweetalert2';
import { CommonUtilitiesService } from '../../services/common-utilities.service';
import { ApiEngineServices } from '../../services/rest-api.service';
import { DtoServicesService } from '../../services/dto.service';
@Component({
  selector: 'app-spe-heure-negative',
  templateUrl: './spe-heure-negative.component.html',
  styleUrls: ['./spe-heure-negative.component.scss']
})
export class SpeHeureNegativeComponent implements OnDestroy{
  @Input() $item: any;  // Paramètre reçu depuis le parent
  private cancelSubscription!: Subscription;

  constructor(
    public activeModal: NgbActiveModal,
    private commonUtilities: CommonUtilitiesService,
    private apiEngineService:ApiEngineServices,
    private dtoServicesService:DtoServicesService
  ) {}

  //ngOnInit(): void {
    // Écouter l'événement cancel-modal
    //this.cancelSubscription = this.modalService.cancelModalEvent.subscribe(() => {
     // this.cancel();
    //});
  //}

  ngOnDestroy(): void {
    // Désabonnement pour éviter les fuites de mémoire
    if (this.cancelSubscription) {
      this.cancelSubscription.unsubscribe();
    }
  }

  // Fermer la modal
  cancel(): void {
    this.activeModal.dismiss('canceled');
  }

  // Soumettre les données
  submit($item: any): void {
    Swal.fire({
      title: 'Confirmation',
      text: 'Vous êtes sur le point de créer ce dossier !',
      icon: 'info',
      showCancelButton: true,
      confirmButtonText: 'Oui',
      cancelButtonText: 'Non',
      allowOutsideClick: false
    }).then((result) => {
      if (result.isConfirmed) {
        let params :any = {};
        //const params = new this.commonUtilities.RequestSw(0, 0, false, null, null, false, null, null, true);
        params.taskItem = {};
        params.taskItem.variables = {};

        // Remplissage des variables
        params.taskItem.variables.nomClient = $item.identite;
        params.taskItem.variables.loginClient = $item.login;
        params.taskItem.variables.offre = $item.formule;
        params.taskItem.variables.status = $item.raisonStatut;
        params.taskItem.variables.categorie = $item.categorie;
        params.taskItem.variables.debit = $item.debit;
        params.taskItem.variables.dateExpiration = $item.dateExp;
        params.taskItem.variables.ville = $item.ville;
        params.taskItem.variables.telephone1 = $item.mobile;
        params.taskItem.variables.nd = $item.technologie === 'ADSL' ? $item.numAdsl : $item.nd;
        params.taskItem.variables.dateCommande = $item.dateCommande;
        params.taskItem.variables.dateExpiration = $item.dateExp;
        params.taskItem.variables.dateAbonnement = $item.contrat;
        params.taskItem.variables.contrat = $item.contrat;
        params.taskItem.variables.typeClient = $item.typeClient;

        // Autres variables
        params.taskItem.variables.APDistribution = $item.APDISTRIBUTION;
        params.taskItem.variables.APTransport = $item.APTRANSPORT;
        params.taskItem.variables.roleUnite = $item.CHEFZONE;
        params.taskItem.variables.distribution = $item.DISTRIB;
        params.taskItem.variables.NE = $item.NE;
        params.taskItem.variables.repartiteur = $item.REPARTITEUR;
        params.taskItem.variables.sr = $item.SR;
        params.taskItem.variables.transport = $item.TRANSPORT;
        params.taskItem.variables.technicien = $item.UNITE;
        params.taskItem.variables.qualificationN1 = $item.libelle;
        params.taskItem.variables.qualificationN2 = $item.qualificationN2;
        params.taskItem.variables.technologie = $item.technologie;
        params.taskItem.variables.cndService = "intervention-terrain";

        // Commentaire
        params.commentaire = new this.dtoServicesService.Commentaire();
        params.commentaire.title = "Creation de dossier SAV " + $item.technologie;
        params.commentaire.content = $item.commentaire;

        // Appel au service web
        this.apiEngineService.createWorkcase({ request: params }).subscribe((response:any) => {
            if (!response.hasError && !response.hasCustomError) {
              Swal.fire({
                title: 'ID DOSSIER',
                html: `<div style="color:#e9573f; font-size:34px; font-weight:bold; letter-spacing: 2px;">
             ${response.item.key}
           </div>`,
                showCancelButton: true,
                confirmButtonText: 'Oui',
                cancelButtonText: 'Non',
                allowOutsideClick: false,
              }).then(() => {
                this.activeModal.close();
              });
            }
          },
          (error:any) => {
          }
        );
      }
    });
  }

}
