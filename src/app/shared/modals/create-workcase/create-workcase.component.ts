import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import {NgbActiveModal,NgbDateParserFormatter,NgbDateStruct,NgbModal,} from '@ng-bootstrap/ng-bootstrap';
import { ToastrService } from 'ngx-toastr';
import {ApiEngineServices,} from '../../services/rest-api.service';
import Swal from 'sweetalert2';
import { Utilities } from '../../services/utilities.service';
import { NgWizardConfig,NgWizardService,StepChangedArgs,StepValidationArgs,STEP_STATE,THEME,} from 'ng-wizard';
import { of } from 'rxjs';
import { GpsPositionComponent } from '../gps-position/gps-position.component';
@Component({
  selector: 'app-create-workcase',
  templateUrl: './create-workcase.component.html',
  styleUrls: ['./create-workcase.component.scss'],
})
export class CreateWorkcaseComponent implements OnInit {
  infosClientForm: any;
  infosDemandeForm: any;
  docCommentForm: any;

  infosClientFormValidators: boolean = false;
  infosDemandeFormValidators: boolean = false;
  docCommentFormValidators: boolean = false;

  isLoading: boolean = false;
  documents: any[] = [];
  userData: string = '';
  segment: string = '';
  modalRef: any;


  villes: any = [];
  offers: any = [];
  dateNow: Date = new Date();
  dateMax: NgbDateStruct = {
    year: this.dateNow.getFullYear(),
    month: this.dateNow.getMonth() + 1,
    day: this.dateNow.getDate(),
  };

  /** **/
  wizardIndex: number = 0;
  config: NgWizardConfig = {
    selected: 0,
    theme: THEME.arrows,
    lang: { next: 'Suivant', previous: 'Précédent' },
    anchorSettings: {
      anchorClickable: false,
      enableAllAnchors: false,
      markDoneStep: true,
      markAllPreviousStepsAsDone: true,
      removeDoneStepOnNavigateBack: true,
      enableAnchorOnDoneStep: false,
    },
    toolbarSettings: {
      showNextButton: false,
      showPreviousButton: false,
      toolbarExtraButtons: [
        // { text: 'Finish', class: 'btn btn-info', event: () => { this.createWorkcase(); } }
      ],
    },
  };

  stepStates = {
    normal: STEP_STATE.normal,
    disabled: STEP_STATE.disabled,
    error: STEP_STATE.error,
    hidden: STEP_STATE.hidden,
  };

  constructor(
    public _activeModal: NgbActiveModal,
    private _ngWizardService: NgWizardService,
    private _toastr: ToastrService,
    private _apiEngine: ApiEngineServices,
    private _modalService: NgbModal,
    private _util: Utilities,
    private _parserFormatter: NgbDateParserFormatter
  ) {
    /** */
    this.infosClientForm = new FormGroup({
      nomClient: new FormControl('', [Validators.required]),
      typePiece: new FormControl('', [Validators.required]),
      numeroPiece: new FormControl('', [Validators.required]),
      typeClient: new FormControl('', [Validators.required]),
      codeClientBSCS: new FormControl('', [Validators.required]),
      contactClient1: new FormControl('', [Validators.required, Validators.minLength(11)]),
      contactClient2: new FormControl('' , [Validators.minLength(11)]),
      email: new FormControl('', [Validators.pattern("^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$")]),
      coordonneesGPS: new FormControl(''),
      ville: new FormControl('', [Validators.required]),
      secteur: new FormControl('', [Validators.required]),
      adresseGeographique: new FormControl(''),
      userCrea: new FormControl(''),
      nomCorrespondant: new FormControl(''),
      contactCorrespondant: new FormControl('', [Validators.minLength(11)])
    });

    /** */
    this.infosDemandeForm = new FormGroup({
      typeAbonnement: new FormControl('', [Validators.required]),
      formule: new FormControl('', [Validators.required]),
      debit: new FormControl(''),
      codeOffre: new FormControl(''),
      dateSignatureContrat: new FormControl('', [Validators.required]),
      contratBSCS: new FormControl(''),
      loginCommercial: new FormControl('', [Validators.required]),
      agenceBTN: new FormControl(''),
      nomCommercialD2D: new FormControl(''),
      nd: new FormControl('', [Validators.required, Validators.minLength(11)]),

      // not set -- on standby
      sn: new FormControl(''),
      mac: new FormControl('')
    });

    /** */
    this.docCommentForm = new FormGroup({
      commentaire: new FormControl('', [Validators.required])
    });
  }

  ngOnInit(): void {

  }

  /** creation dossier */
  createWorkcase(): void {
    // valid last form
    if (this.docCommentForm.invalid) {
      this.docCommentFormValidators = true;
      return;
    }
    // document required -- check document
    if(this.documents.length == 0){
      Swal.fire({
        title: 'Document obligatoire',
        text: `Merci de joindre les documents relatives à la prise de commande !`,
        icon: 'info',
        showCancelButton: false,
        confirmButtonColor: '#f16e00',
        confirmButtonText: 'OK',
      })
      return;
    }
    Swal.fire({
      title: 'Confirmation',
      text: `Vous êtes sur le point de créer un nouveau dossier \ncontinuer ?`,
      icon: 'info',
      showCancelButton: true,
      confirmButtonColor: '#f16e00',
      confirmButtonText: 'Créer le dossier',
      cancelButtonText: 'Annuler',
    }).then((choice) => {
      if (choice.value) {
        // build req object
        let variables = {
          ...this.infosClientForm.value,
          ...this.infosDemandeForm.value,
        };
        variables.formule = variables.formule.libelle; // set good value for formule
        variables.dateSignatureContrat = this._parserFormatter.format(
          variables.dateSignatureContrat
        );
        /*
        let commentaire = this._util.buildComment(
          'Création dossier',
          this.docCommentForm.get('commentaire').value
        );

        let data = {
          withAContract: 'OUI',
          taskItem: { variables: variables, commentaire: commentaire },
          documents: this.documents,
        };

        // call service
        this.isLoading = true;
        this._apiEngine.createWorkcase(data).subscribe(
          (res) => {
            this.isLoading = false;
            if (res && !res.hasError && !res.hasCustomError) {
              // display id dossier
              Swal.fire({
                title: 'Dossier crée avec succès !',
                text: `ID Dossier : ${res.taskItem.idDossier}`,
                icon: 'info',
                showCancelButton: false,
                confirmButtonColor: '#f16e00',
                confirmButtonText: 'OK',
              }).then(() => {
                this._activeModal.close();
              });
            } else {
              this._toastr.error(
                res.status ? res.status.message : '',
                "Erreur, veuillez contacter l'administrateur"
              );
            }
          },
          (err) => {
            this.isLoading = false;
            this._toastr.error('Problême de communication', 'Erreur');
          }
        );
        */
      } else if (choice.dismiss === Swal.DismissReason.cancel) {
        // nothing
      }
    });
  }

  /** open modal for add Gps */
  addPositionGps() {
    this.modalRef = this._modalService.open(GpsPositionComponent, {
      centered: true,
      backdrop: 'static',
      size: 'lg',
      windowClass: 'ping-box',
      scrollable: false,
    });

    this.modalRef.componentInstance.title =
      'Localiser la position GPS du client';
    this.modalRef.componentInstance.onlyView = false;
    this.modalRef.componentInstance.coordonneesToShow = this.infosClientForm.get('coordonneesGPS').value;
    this.modalRef.componentInstance.markerIconPath =
      'assets/leaflet/customer_marker_o.svg';
    this.modalRef.result.then(
      (result : any) => {
        this.infosClientForm.patchValue({ coordonneesGPS: result });
      },
      (dismiss : any) => {
        // nothing
      }
    );
  }

  /** ***************************************
   * STEPPER STUFFS *************************
   * ****************************************/

  /** Go to previous page */
  showPreviousStep(event?: Event) {
    this._ngWizardService.previous();
  }

  /** Go to next page after validation */
  showNextStep(event?: Event) {
    switch (this.wizardIndex) {
      case 0:
        if (this.infosClientForm.invalid) {
          this.infosClientFormValidators = true;
          return;
        } else {
          this._ngWizardService.next();
        }
        break;
      case 1:
        if (this.infosDemandeForm.invalid) {
          this.infosDemandeFormValidators = true;
          return;
        } else {
          this._ngWizardService.next();
        }
        break;
      default:
        return;
    }
  }

  resetWizard(event?: Event) {
    this._ngWizardService.reset();
  }

  setTheme(theme: THEME) {
    this._ngWizardService.theme(theme);
  }

  /** logic vérification per page */
  stepChanged(args: any) {
    this.wizardIndex = args.step.index;
  }

  isValidFunctionReturnsBoolean(args: StepValidationArgs) {
    return true;
  }

  isValidFunctionReturnsObservable(args: StepValidationArgs) {
    return of(true);
  }

  /** Document dropzone definition */
  addDocument(event:any) {
    this.documents = event;
  }

}
