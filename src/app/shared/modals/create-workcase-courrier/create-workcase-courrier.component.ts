import { Component, Input, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { ToastrService } from 'ngx-toastr';
import Swal from 'sweetalert2';
import { PRIORITE_LIST, TYPE_COURRIER } from '../../app-config';
import { TypeCommande } from '../../app-config';
import { DocumentW4 } from '../../app-models';
import {
  ApiEngineServices,
  ApiMFlowService,
} from '../../services/rest-api.service';
import { Utilities } from '../../services/utilities.service';

@Component({
  selector: 'app-create-workcase-courrier',
  templateUrl: './create-workcase-courrier.component.html',
  styleUrls: ['./create-workcase-courrier.component.scss'],
})
export class CreateWorkcaseCourrierComponent implements OnInit {

  currentStep: number = 1;
  lastStep: number = 2;
  typeCommande: string = TypeCommande.COURRIER;
  prioriteList: any = PRIORITE_LIST;
  typeCourrierList: any[] = TYPE_COURRIER;
  generatedCompteClient?: number;

  // Form
  step1Form: any;
  step1FormValidators: boolean = false;
  step2Form: any;
  step2FormValidators: boolean = false;

  // data list
  commercialList: any = [];

  // loader
  isCheckClient: boolean = false;
  isHttpLoader: boolean = false;
  isSubmit: boolean = false;

  // wf variables
  documents: DocumentW4[] = [];

  constructor(
    public _activeModal: NgbActiveModal,
    public _util: Utilities,
    private _toastr: ToastrService,
    private _apiEngine: ApiEngineServices,
    private _apiMflow: ApiMFlowService
  ) {
    this.step1Form = new FormGroup({
      statutClient: new FormControl('ancien', [Validators.required]),
      compteClient: new FormControl('', [Validators.required]),
      raisonSociale: new FormControl('', [Validators.required]),
      nomCorrespondant: new FormControl('', [Validators.required]),
      contact: new FormControl('', [
        Validators.minLength(10),
        Validators.maxLength(10),
        Validators.required,
      ]),
      email: new FormControl('', [
        Validators.pattern('^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$'),
        Validators.required,
      ]),
      commercial: new FormControl('', [Validators.required]),
      priorite: new FormControl('Normal', [Validators.required]),
    });

    this.step2Form = new FormGroup({
      commentaire: new FormControl('', [Validators.required]),
      typeCourrier: new FormControl('', [Validators.required]),
      nbreNumeroPorter: new FormControl('', [Validators.required]),
      objetCourrier: new FormControl('', [Validators.required]),
    });
  }

  ngOnInit(): void {
    this.getCommercial();
  }

  /** handle navigate to previous step */
  previousStep(): void {
    if (this.currentStep > 1) {
      this.currentStep = this.currentStep - 1;
      console.log(this.currentStep);
    }
  }

  /** handle navigate to next step */
  nextStep(): void {
    if (this.currentStep === 1) {
      // Step 1 :: check if step 1 is valid otherwise return
      if (this.step1Form.invalid) {
        this.step1FormValidators = true;
        return;
      } else {
        this.createClient().then((compteClient: number) => {
            this.currentStep++;
        });
      }
    }
  }

  /** cancel form */
  cancel(): void {
    Swal.fire({
      title: 'Confirmation',
      text: 'Voulez-vous annuler la création ?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#f16e00',
      confirmButtonText: 'Oui',
      cancelButtonText: 'Non',
    }).then((choice) => {
      if (choice.value) {
          this._activeModal.dismiss();
      }
    });
  }

  /** create workcase */
    createWorkcase(): void {
      // check if step 3 is valid otherwise return
      if (this.step2Form.invalid) {
        this.step2FormValidators = true;
        return;
      } else if (this.documents.length == 0) {
        Swal.fire({
          title: 'Aucun document !',
          text: 'Veuillez joindre le courrier.',
          icon: 'warning',
          confirmButtonText: 'OK',
        });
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
                priorite: this.step1Form.value.priorite,
                interlocuteur: this.step1Form.value.nomCorrespondant,
                nom: this.step1Form.value.raisonSociale,
                mobileClient: this.step1Form.value.contact,
                email: this.step1Form.value.email,
                compteClient: this.step1Form.value.compteClient?.toString(),
                commercialLogin: this.step1Form.value.commercial?.login,
                commercial: this.step1Form.value.commercial?.nom,
                isPlageTraitement: 'false',
                typeClient: this.step1Form.value.statutClient,
                //
                typeCourrier: this.step2Form.value.typeCourrier,
                nbreNumeroPorter: this.step2Form.value.nbreNumeroPorter?.toString(),
                objetCourrier: this.step2Form.value.objetCourrier,
              },
            },
            commentaire: {
              title: 'Saisie commerciale',
              content: this.step2Form.value.commentaire,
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


  /** Get commercial list */
  getCommercial(): void {
    const params = {
      user: '1',
      isSimpleLoading: true,
      data: {},
    };
    //
    this._apiMflow.getCommercialList(params).subscribe(
      (response) => {
        if (response && !response.hasError && !response.hasCustomError) {
          this.commercialList = response.items;
        } else {
          this._toastr.error(
            response.status ? response.status.message : '',
            "Erreur, veuillez contacter l'administrateur"
          );
        }
      },
      (error) => {
        this._toastr.error('Problême de communication', 'Erreur');
      }
    );
  }

  /** get Info client */
  getClient(): void {
    if (this.step1Form.value.statutClient == 'ancien') {
      const compte = this.step1Form.value.compteClient;
      if (!this._util.isNullOrEmpty(compte)) {
        this.isCheckClient = true;
        const params = {
          user: '1',
          data: {
            compteClient: compte,
            compteClientParam: {
              operator: '=',
            },
          },
        };
        this._apiMflow.getClient(params).subscribe(
          (response) => {
            if (response && !response.hasError) {
              if (response.items && response.items.length > 0) {
                const client = response.items[0];
                this.step1Form.controls.raisonSociale.setValue(client.nom);
                this.step1Form.controls.nomCorrespondant.setValue(
                  client.prenom
                );
                this.step1Form.controls.contact.setValue(client.mobile);
                this.step1Form.controls.email.setValue(client.email);
              } else {
                Swal.fire({
                  title: 'Oops !',
                  text: 'Numéro compte client introuvable',
                  icon: 'warning',
                  confirmButtonText: 'OK',
                });
              }
            } else {
              this._toastr.error(
                response.status ? response.status.message : '',
                "Erreur, veuillez contacter l'administrateur"
              );
            }

            this.isCheckClient = false;
          },
          (error) => {
            this.isCheckClient = false;
            this._toastr.error('Problême de communication', 'Erreur');
          }
        );
      }
    }
  }

  /*******************************************************/
  /** create client */
  createClient(): Promise<any> {
    this.isHttpLoader = true;
    return new Promise((resolve, reject) => {
      const params = {
        user: '1',
        datas: [
          {
            compteClient: this.step1Form.value.compteClient,
            nom: this.step1Form.value.raisonSociale,
            prenom: this.step1Form.value.nomCorrespondant,
            mobile: this.step1Form.value.contact,
            email: this.step1Form.value.email,
          },
        ],
      };
      this._apiMflow.createClient(params).subscribe(
        (response) => {
          if (response && !response.hasError) {
            resolve(response.items[0].compteClient);
          } else {
            reject(null);
            this._toastr.error(
              response.status ? response.status.message : '',
              "Erreur, veuillez contacter l'administrateur"
            );
          }
          this.isHttpLoader = false;
        },
        (error) => {
          this.isHttpLoader = false;
          reject(null);
          this._toastr.error('Problême de communication', 'Erreur');
        }
      );
    });
  }


  onChangeTypeClient(statut: string): void {
    if (
      statut == 'nouveau' &&
      !this._util.isNullOrEmpty(this.generatedCompteClient)
    ) {
      // set already generated id compte client
      this.step1Form.reset({
        statutClient: 'nouveau',
        compteClient: this.generatedCompteClient,
      });
    } else if (
      statut == 'nouveau' &&
      this._util.isNullOrEmpty(this.generatedCompteClient)
    ) {
      this.isHttpLoader = true;
      //** generate new id compte client */
      const params = { data: {} };
      //
      this._apiMflow.getCompteClient(params).subscribe(
        (response) => {
          if (response && !response.hasError && !response.hasCustomError) {
            const newIdClient = response.compteClient;
            this.generatedCompteClient = response.compteClient;
            this.step1Form.reset({
              statutClient: 'nouveau',
              compteClient: newIdClient,
            });
          } else {
            this._toastr.error(
              response.status ? response.status.message : '',
              "Erreur, veuillez contacter l'administrateur"
            );
          }
          this.isHttpLoader = false;
        },
        (error) => {
          this.isHttpLoader = false;
          this._toastr.error('Problême de communication', 'Erreur');
        }
      );
    } else {
      this.step1Form.reset({ statutClient: 'ancien', compteClient: '' });
    }
  }

  /** Document dropzone definition */
  addDocument(event : any) {
    this.documents = event;
  }
}
