import { Component, Input, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { ToastrService } from 'ngx-toastr';
import Swal from 'sweetalert2';
import { PRIORITE_LIST, TypeCommande } from '../../app-config';
import {
  ApiEngineServices,
  ApiMFlowService,
} from '../../services/rest-api.service';
import { Utilities } from '../../services/utilities.service';
import { StorageService } from '../../services/storage.service';
import { DocumentW4 } from '../../app-models';

@Component({
  selector: 'app-create-workcase-activation',
  templateUrl: './create-workcase-activation.component.html',
  styleUrls: ['./create-workcase-activation.component.scss'],
})
export class CreateWorkcaseActivationComponent implements OnInit {
  @Input() title!: string;
  @Input() idDossier!: any;
  @Input() idTache!: any;

  currentStep: number = 1;
  lastStep: number = 3;
  typeSaisie: string = 'unitaire';
  typeOperation: string = TypeCommande.ACTIVATION;
  prioriteList: any = PRIORITE_LIST;
  generatedCompteClient?: number;
  nbreIMSI: number = 0;
  nbreIMSIPlage: number = 0;
  badRange: boolean = false;
  currentActorLogin: any;

  currentIMSI: string = '';
  beginPlageIMSI: string = '';
  endPlageIMSI: string = '';

  // Form
  step1Form: any;
  step1FormValidators: boolean = false;
  step2Form: any;
  step2FormValidators: boolean = false;
  step3Form: any;
  step3FormValidators: boolean = false;

  // data list
  commercialList: any = [];
  formuleList: any = [];
  ratePlanList: any = [];
  servicesList: any = [];
  simCardList: any = [];
  imsiPlageList: any = [];

  // loader
  isLoadFormule: boolean = false;
  isLoadRatePlan: boolean = false;
  isLoadService: boolean = false;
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
    private _storageService: StorageService,
    private _apiMflow: ApiMFlowService
  ) {
    this.currentActorLogin =
      this._storageService.getCurrentActor()?.actor.login;
    this.step1Form = new FormGroup({
      statutClient: new FormControl('ancien', [Validators.required]),
      compteClient: new FormControl('', [Validators.required]),
      raisonSociale: new FormControl('', [Validators.required]),
      nomCorrespondant: new FormControl(''),
      contact: new FormControl('', [
        Validators.minLength(10),
        Validators.maxLength(10),
      ]),
      email: new FormControl('', [
        Validators.pattern('^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$'),
      ]),
      commercial: new FormControl('', [Validators.required]),
      priorite: new FormControl('Normal', [Validators.required]),
    });

    this.step2Form = new FormGroup({
      ratePlan: new FormControl('', [Validators.required]),
      formule: new FormControl('', [Validators.required]),
    });

    this.step3Form = new FormGroup({
      commentaire: new FormControl('', [Validators.required]),
    });
  }

  /** handle navigate to previous step */
  previousStep(): void {
    if (this.currentStep > 1) {
      this.currentStep = this.currentStep - 1;
    }
  }

  /** handle navigate to next step */
  nextStep(): void {
    switch (this.currentStep) {
      // Step 1 :: check if step 1 is valid otherwise return
      case 1:
        if (this.step1Form.invalid) {
          this.step1FormValidators = true;
          return;
        } else {
          this.createClient().then((compteClient: number) => {
            this.createDossier().then((idDossier: number) => {
              this.currentStep++;
            });
          });
        }
        break;

      // Step 2 :: check if step 1 is valid otherwise return
      case 2:
        if (this.step2Form.invalid) {
          this.step2FormValidators = true;
          return;
        } else if (
          (this.typeSaisie == 'unitaire' && this.simCardList.length == 0) ||
          (this.typeSaisie == 'plage' && this.imsiPlageList.length == 0)
        ) {
          Swal.fire({
            title: 'Aucune carte SIM !',
            text: 'Veuillez insérer la liste des cartes SIM',
            icon: 'warning',
            confirmButtonText: 'OK',
          });
          return;
        } else {
          this.currentStep++;
        }
        break;
    }
  }

  ngOnInit(): void {
    this.getCommercial();
    this.getRatePlan();
  }

  /** submit form */
  submit(): void {
    // check if step 3 is valid otherwise return
    if (this.step3Form.invalid) {
      this.step3FormValidators = true;
      return;
    } else if (this.documents.length == 0) {
      Swal.fire({
        title: 'Aucun document !',
        text: 'Veuillez joindre les documents relatives à la demande.',
        icon: 'warning',
        confirmButtonText: 'OK',
      });
      return;
    }
    // otherwise begin submit step
    Swal.fire({
      title: 'Confirmation',
      text: 'Voulez-vous soumettre la création ?',
      icon: 'info',
      showCancelButton: true,
      confirmButtonColor: '#f16e00',
      confirmButtonText: 'Oui',
      cancelButtonText: 'Non',
    }).then((choice) => {
      if (choice.value) {
        if (this.typeSaisie == 'unitaire') {
          // if single imsi input -> submit task
          this.submitTask(this.typeOperation).then((res: any) => {
            Swal.fire({
              title: 'ID Dossier crée',
              html: `<div style="font-size: 1.5rem;color: #dc3545;font-weight: 600;">${this.idDossier}</div>`,
              icon: 'info',
              showCancelButton: false,
              confirmButtonColor: '#f16e00',
              confirmButtonText: 'OK',
            }).then(() => {
              this._activeModal.close();
            });
          });
        } else {
          // if single imsi input -> save task
          this.insertIMSIPlage().then((res: any) => {
            this.saveTask().then((res: any) => {
              Swal.fire({
                title: 'ID Dossier crée',
                html: `<div style="font-size: 1.5rem;color: #dc3545;font-weight: 600;">${this.idDossier}</div><br><div>Attribution des SIM en cours, veuillez plus tard vérifier l'état d’avancement avant de soumettre la tâche !</div>`,
                icon: 'info',
                showCancelButton: false,
                confirmButtonColor: '#f16e00',
                confirmButtonText: 'OK',
              }).then(() => {
                this._activeModal.close();
              });
            });
          });
        }
      }
    });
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
        this.removeAssignedNumber().then((res: any) => {
          this.submitTask('annuler').then((res: any) => {
            this._toastr.success('Dossier annulé avec succès !', 'Cancel');
            this._activeModal.dismiss();
          });
        });
      }
    });
  }

  /** load formule by rate plan */
  getRatePlan(): void {
    this.isLoadRatePlan = true;
    const params = { data: {} };
    //
    this._apiMflow.getListPlanTarifaire(params).subscribe(
      (response) => {
        if (response && !response.hasError && response.items) {
          this.ratePlanList = response.items;
        } else {
          this._toastr.error(
            response.status ? response.status.message : '',
            "Erreur, veuillez contacter l'administrateur"
          );
        }
        this.isLoadRatePlan = false;
      },
      (error) => {
        this._toastr.error('Problême de communication', 'Erreur');
        this.isLoadRatePlan = false;
      }
    );
  }

  /** load formule by rate plan */
  getFormuleByRatePlan(): void {
    this.isLoadFormule = true;
    this.formuleList = [];
    //
    this.step2Form.controls.formule.setValue('');
    this.step2Form.get('formule').updateValueAndValidity();
    //
    const codeRateplan = this.step2Form.value.ratePlan?.codeRateplan;
    if (this._util.isNullOrEmpty(codeRateplan)) {
      return;
    }
    //
    const params = {
      data: {
        codeRateplan: codeRateplan,
      },
    };
    //
    this._apiMflow.getListFormuleByPlanTarifaireCode(params).subscribe(
      (response) => {
        if (response && !response.hasError && response.items) {
          this.formuleList = response.items;
        } else {
          this._toastr.error(
            response.status ? response.status.message : '',
            "Erreur, veuillez contacter l'administrateur"
          );
        }

        this.isLoadFormule = false;
      },
      (error) => {
        this._toastr.error('Problême de communication', 'Erreur');
        this.isLoadFormule = false;
      }
    );
  }

  /** load formule by rate plan */
  getServicesByFormule(): void {
    this.isLoadService = true;
    this.servicesList = [];
    //
    const codeServicePackages =
      this.step2Form.value.formule?.codeServicePackages;
    if (this._util.isNullOrEmpty(codeServicePackages)) {
      return;
    }
    //
    const params = {
      data: {
        codeServicePackages: codeServicePackages,
      },
    };
    //
    this._apiMflow.getListServicesByFormuleCode(params).subscribe(
      (response) => {
        if (response && !response.hasError && response.items) {
          this.servicesList = response.items;
        } else {
          this._toastr.error(
            response.status ? response.status.message : '',
            "Erreur, veuillez contacter l'administrateur"
          );
        }

        this.isLoadService = false;
      },
      (error) => {
        this._toastr.error('Problême de communication', 'Erreur');
        this.isLoadService = false;
      }
    );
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
          // concat prenom et nom
          this.commercialList = response.items.map((item : any) => {
            item.nom = item.prenom ? item.prenom + ' ' + item.nom : item.nom;
            return item;
          });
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

  onChangeTypeSaisie(): void {
    return;
    if (this.typeSaisie == 'unitaire') {
      this.imsiPlageList = [];
    } else {
      this.simCardList = [];
    }
    this.nbreIMSI = 0;
  }

  /** remove single SIM CARD */
  removeIMSI(index: number, sim: any): void {
    /*
    this.removeSIM(sim).then((res)=> {
    this.simCardList.splice(index, 1);
    this.nbreIMSI = this.simCardList.length;
    })
*/
    this.simCardList.splice(index, 1);
    this.nbreIMSI = this.simCardList.length;
  }

  /** add single SIM CARD */
  addIMSI(imsi: string): void {
    if (this.step2Form.invalid) {
      this.step2FormValidators = true;
      return;
    }
    if (imsi) {
      // check if imsi already exist
      if (this.simCardList.find((item : any) => item.imsi == imsi)) {
        Swal.fire({
          title: 'IMSI déjà inséré',
          icon: 'warning',
          confirmButtonText: 'OK',
        });
        return;
      } else {
        this.getSIM(imsi).then((res) => {
          this.simCardList.push({
            imsi: res.imsi,
            numero: res.msisdn,
            lot: res.lot,
            sim: res.sim,
            pin: res.pin,
            puk: res.puk,
            ratePlan: res.libelleNewRatePlan,
            formule: res.libelleNewFormule,
          });
          this.nbreIMSI = this.simCardList.length;
          this.currentIMSI = '';
        });
      }
    }
  }

  /** add plage SIM CARD */
  addPlageIMSI(): void {
    if (this.step2Form.invalid) {
      this.step2FormValidators = true;
      return;
    }
    if (this.beginPlageIMSI && this.endPlageIMSI) {
      const begin = parseInt(this.beginPlageIMSI);
      const end = parseInt(this.endPlageIMSI);
      const diff = end - begin + 1;

      if (end < begin) {
        this.badRange = true;
        return;
      }

      this.imsiPlageList.push({
        debut: begin,
        fin: end,
        nombre: diff,
        ratePlan: this.step2Form.value.ratePlan?.planTarifaire,
        formule: this.step2Form.value.formule?.formule,
      });
      this.nbreIMSIPlage = this.nbreIMSIPlage + diff;
      this.beginPlageIMSI = '';
      this.endPlageIMSI = '';
    }
  }

  /** remove single SIM CARD */
  removeIMSIPlage(index: number, plage: any): void {
    this.imsiPlageList.splice(index, 1);
    this.nbreIMSIPlage = this.nbreIMSIPlage - plage.nombre;
  }

  /** Document dropzone definition */
  addDocument(event : any): void {
    this.documents = event;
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

  /** create dossier */
  createDossier(): Promise<any> {
    this.isHttpLoader = true;
    return new Promise((resolve, reject) => {
      const params = {
        user: '1',
        datas: [
          {
            client: this.step1Form.value.compteClient,
            commercial: this.step1Form.value.commercial.id,
            idDossier: this.idDossier,
          },
        ],
      };
      this._apiMflow.createDossier(params).subscribe(
        (response) => {
          if (response && !response.hasError) {
            resolve(response.items[0].id);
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

  /** submit task */
  submitTask(typeCommande: string): Promise<any> {
    return new Promise((resolve, reject) => {
      this.isHttpLoader = true;
      const params = {
        taskItem: {
          idTache: this.idTache,
          idDossier: this.idDossier,
          variables: {
            typeCommande: typeCommande,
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
            planTarifaire: this.step2Form.value.ratePlan.planTarifaire,
            formule: this.step2Form.value.formule.formule,
          },
        },
        commentaire: {
          title: 'Saisie commerciale',
          content: this.step3Form.value.commentaire,
        },
        documents: this.documents,
      };
      //
      this._apiEngine.submitTask(params).subscribe(
        (response) => {
          if (response && !response.hasError) {
            resolve(800);
            this.isHttpLoader = false;
          } else {
            reject(null);
            this.isHttpLoader = false;
            this._toastr.error(
              response.status ? response.status.message : '',
              "Erreur, veuillez contacter l'administrateur"
            );
          }
        },
        (error) => {
          reject(null);
          this.isHttpLoader = false;
          this._toastr.error('Problême de communication', 'Erreur');
        }
      );
    });
  }

  /** save task */
  saveTask() {
    return new Promise((resolve, reject) => {
      this.isHttpLoader = true;
      const params = {
        taskItem: {
          idTache: this.idTache,
          idDossier: this.idDossier,
          variables: {
            typeCommande: this.typeOperation,
            priorite: this.step1Form.value.priorite,
            interlocuteur: this.step1Form.value.nomCorrespondant,
            nom: this.step1Form.value.raisonSociale,
            mobileClient: this.step1Form.value.contact,
            email: this.step1Form.value.email,
            compteClient: this.step1Form.value.compteClient?.toString(),
            commercialLogin: this.step1Form.value.commercial?.login,
            commercial: this.step1Form.value.commercial?.nom,
            isPlageTraitement: 'true',
            typeClient: this.step1Form.value.statutClient,
            //
            planTarifaire: this.step2Form.value.ratePlan.planTarifaire,
            formule: this.step2Form.value.formule.formule,
          },
        },
        commentaire: {
          title: 'Saisie commerciale',
          content: this.step3Form.value.commentaire,
        },
        documents: this.documents,
      };
      //
      this._apiEngine.saveTask(params).subscribe(
        (response) => {
          if (response && !response.hasError) {
            resolve(true);
            this.isHttpLoader = false;
          } else {
            reject(false);
            this.isHttpLoader = false;
            this._toastr.error(
              response.status ? response.status.message : '',
              "Erreur, veuillez contacter l'administrateur"
            );
          }
        },
        (error) => {
          reject(false);
          this.isHttpLoader = false;
          this._toastr.error('Problême de communication', 'Erreur');
        }
      );
    });
  }

  getSIM(imsi: any): Promise<any> {
    return new Promise((resolve, reject) => {
      this.isHttpLoader = true;
      const params = {
        user: '1',
        data: {
          imsi: imsi.toString(),
          libelleNewFormule: this.step2Form.value.formule.formule,
          libelleNewRatePlan: this.step2Form.value.ratePlan.planTarifaire,
          newFormule: this.step2Form.value.formule.codeServicePackages,
          newRatePlan: this.step2Form.value.ratePlan.codeRateplan,
          idDossier: this.idDossier,
          typeOperation: this.typeOperation,
        },
      };
      this._apiMflow.getSingleSIM(params).subscribe(
        (response) => {
          if (response && !response.hasError) {
            if (response.status.code == 800) {
              resolve(response.items[0]);
            } else {
              reject(null);
              this._toastr.warning(
                response.status ? response.status.message : '',
                'Oops !'
              );
            }
            this.isHttpLoader = false;
          } else {
            reject(null);
            this._toastr.error(
              response.status ? response.status.message : '',
              "Erreur, veuillez contacter l'administrateur"
            );
            this.isHttpLoader = false;
          }
        },
        (error) => {
          reject(null);
          this._toastr.error('Problême de communication', 'Erreur');
          this.isHttpLoader = false;
        }
      );
    });
  }

  /** remove assigned number */
  removeAssignedNumber(): Promise<any> {
    return new Promise((resolve, reject) => {
      const params = {
        user: '1',
        datas: [
          {
            idDossier: this.idDossier,
            typeOperation: this.typeOperation,
          },
        ],
      };
      this._apiMflow.removeAssignedNumber(params).subscribe(
        (response) => {
          if (response && !response.hasError) {
            resolve(800);
          } else {
            reject(null);
            this._toastr.error(
              response.status ? response.status.message : '',
              "Erreur, veuillez contacter l'administrateur"
            );
          }
        },
        (error) => {
          reject(null);
          this._toastr.error('Problême de communication', 'Erreur');
        }
      );
    });
  }

  /** Insertion plage in DB */
  insertIMSIPlage(): Promise<any> {
    this.isHttpLoader = true;
    return new Promise((resolve, reject) => {
      //
      const objList: any[] = [];
      this.imsiPlageList.forEach((plage : any) => {
        objList.push({
          dossier: this.idDossier,
          plageDebut: plage.debut,
          plageFin: plage.fin,
          idPlan: this.step2Form.value.ratePlan.codeRateplan,
          plan: this.step2Form.value.ratePlan.planTarifaire,
          idFormule: this.step2Form.value.formule.codeServicePackages,
          formule: this.step2Form.value.formule.formule,
          actor: this.currentActorLogin,
          typeOperation: this.typeOperation,
        });
      });
      //
      const params = {
        user: '1',
        datas: [...objList],
      };
      //
      this._apiMflow.createRangeSim(params).subscribe(
        (response) => {
          if (response && !response.hasError) {
            if (response.status.code == 800) {
              resolve(response.items[0]);
            } else {
              reject(null);
              this._toastr.warning(
                response.status ? response.status.message : '',
                'Oops !'
              );
            }
            this.isHttpLoader = false;
          } else {
            reject(null);
            this._toastr.error(
              response.status ? response.status.message : '',
              "Erreur, veuillez contacter l'administrateur"
            );
            this.isHttpLoader = false;
          }
        },
        (error) => {
          this.isHttpLoader = false;
          reject(null);
          this._toastr.error('Problême de communication', 'Erreur');
        }
      );
    });
  }
}
