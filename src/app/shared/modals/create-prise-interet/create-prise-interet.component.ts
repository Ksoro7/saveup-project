import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { ToastrService } from 'ngx-toastr';
import Swal from 'sweetalert2';
import { TypeCommande, SECTEUR_ACTIVITE, EFFECTIF_LIST, OPERATEUR_LIST, MANAGER_VENTE_LIST } from '../../app-config';
import { DocumentW4 } from '../../app-models';
import {
  ApiEngineServices,
  ApiMFlowService
} from '../../services/rest-api.service';
import { Utilities } from '../../services/utilities.service';

@Component({
  selector: 'app-create-prise-interet',
  templateUrl: './create-prise-interet.component.html',
  styleUrls: ['./create-prise-interet.component.scss'],
})
export class CreatePriseInteretComponent implements OnInit {
  //
  typeCommande = TypeCommande.DECOUVERTE;

  secteurActiviteList: any[] = SECTEUR_ACTIVITE;
  effectifList: any[] = EFFECTIF_LIST;
  operateurList: any[] = OPERATEUR_LIST;
  managerVenteList: any[] = MANAGER_VENTE_LIST;

  // loader
  isHttpLoader: boolean = false;
  isSubmit: boolean = false;

  // form
  createForm: any;
  createFormValidators: boolean = false;

  // wf variables
  documents: DocumentW4[] = [];

  constructor(
    public _activeModal: NgbActiveModal,
    public _util: Utilities,
    private _toastr: ToastrService,
    private _apiEngine: ApiEngineServices,
    private _apiMflow: ApiMFlowService
  ) {
    this.createForm = new FormGroup({
      raisonSociale: new FormControl('', [Validators.required]),
      nomCorrespondant: new FormControl('', [Validators.required]),
      contactCorrespondant: new FormControl('', [
        Validators.minLength(10),
        Validators.maxLength(10),
        Validators.required,
      ]),
      secteurActivite: new FormControl('', [Validators.required]),
      effectifEmploye: new FormControl('', [Validators.required]),
      operateurActuel: new FormControl('', [Validators.required]),
      nbreNumFlotte: new FormControl('', [Validators.required]),
      nbreNumPorter: new FormControl('', [Validators.required]),
      managerVente: new FormControl('', [Validators.required]),
      contactManagerVente: new FormControl('', [
        Validators.minLength(10),
        Validators.maxLength(10),
        Validators.required,
      ]),
      emailManagerVente: new FormControl('', [
        Validators.required,
        Validators.pattern('^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$'),
      ]),
    });
  }

  ngOnInit(): void {
  }

  /** create workcase */
  createWorkcase(): void {
    // valid last form
    if (this.createForm.invalid) {
      this.createFormValidators = true;
      return;
    }

    Swal.fire({
      title: 'Confirmation',
      text: `Vous êtes sur le point de créer un nouveau dossier \ncontinuer ?`,
      icon: 'info',
      showCancelButton: true,
      confirmButtonColor: '#f16e00',
      confirmButtonText: 'Oui',
      cancelButtonText: 'Non',
    }).then((choice) => {
      if (choice.value) {
        this.isHttpLoader = true;
        const params = {
          taskItem: {
            variables: {
                typeCommande: this.typeCommande,
                nom: this.createForm.value.raisonSociale,
                interlocuteur: this.createForm.value.nomCorrespondant,
                mobileClient: this.createForm.value.contactCorrespondant,
                secteurActivite: this.createForm.value.secteurActivite,
                effectifEmployer : this.createForm.value.effectifEmploye,
                operateur : this.createForm.value.operateurActuel,
                nbreNumeroFlotteExistente : this.createForm.value.nbreNumFlotte?.toString(),
                nbreNumeroPorter : this.createForm.value.nbreNumPorter?.toString(),
                managerMarche: this.createForm.value.managerVente?.nom,
                contactManagerMarche: this.createForm.value.contactManagerVente,
                emailManagerMarche: this.createForm.value.emailManagerVente
            }
          },
          commentaire: {
            title: 'Saisie commerciale',
            content: "Nouvelle prise d'intérêt",
          },
          documents: this.documents,
        };
        // call service
        this._apiEngine.createWorkcase(params).subscribe(
          (response) => {
            if (response && !response.hasError && !response.hasCustomError) {
              const idDossier = response.item.key;
              Swal.fire({
                title: 'ID Dossier crée !',
                html: `<div style="font-size: 1.5rem;color: #dc3545;font-weight: 600;">ID ${idDossier}</div>`,
                icon: 'info',
                showCancelButton: false,
                confirmButtonColor: '#f16e00',
                confirmButtonText: 'OK',
              }).then(() => {
                this._activeModal.close();
              });
            } else {
              this._toastr.error(
                response.message ? response.message : '',
                'Erreur de génération du dossier workflow !'
              );
            }
            this.isHttpLoader = false;
          },
          (error) => {
            this.isHttpLoader = false;
            this._toastr.error(error + 'Problême de communication');
          }
        );
      }});

  }

  onSelectManager():void {
    const manager = this.createForm.value.managerVente;
    if (manager) {
      this.createForm.patchValue({
        contactManagerVente: manager.contact,
        emailManagerVente: manager.email,
      });
    };
  }

}
