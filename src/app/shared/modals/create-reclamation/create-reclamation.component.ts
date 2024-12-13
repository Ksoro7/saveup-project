import { Component, OnInit, Inject, Input } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { CommonUtilitiesService} from '../../services/common-utilities.service';
import {SecurityService} from '../../services/security.service';
import { DtoServicesService } from '../../services/dto.service';


import Swal from 'sweetalert2';
import { ApiEngineServices, ApiMFlowService } from '../../services/rest-api.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { CreateWorkcaseComponent } from '../create-workcase/create-workcase.component';
import { StorageService } from '../../services/storage.service';
import { Utilities } from '../../services/utilities.service';
import { DocumentW4 } from '../../app-models';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';

@Component({
  selector: 'app-create-reclamation',
  templateUrl: 'create-reclamation.component.html',
  styleUrls: ['create-reclamation.component.scss']
})
export class CreateReclamationComponent implements OnInit {
  CreateReclamation!: FormGroup;
  // data:any;
  @Input()qt:any;
  @Input() idDossier: any = null;

  documents: any[] = [];
  isLoadingAttachFile: boolean = false;
  username: string = '';
  _reassignTask:boolean=false;
  isInitiator: boolean = false;
  $telephone2:any;
  adresseVille:any;
  @Input()$item: any;
  q2: string = '';
  _initiatorOSS: boolean = false;
  port: string = "";
  statusCreate: boolean = true;
  dataSignalisationCreate: any = {};
  constructor(
    public activeModal: NgbActiveModal,
    private fb: FormBuilder,
    private commonUtilities: CommonUtilitiesService,
    private dto: DtoServicesService,
    private security: SecurityService,
    private apiMFlow : ApiMFlowService,
    private _storageService: StorageService,
    public _util: Utilities,
    private _toastr: ToastrService,
    public _apiEngine: ApiEngineServices,
    private _router: Router
    // public dialogRef: MatDialogRef<CreateReclamationComponent>,
    // @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    
  }

  ngOnInit(): void {
    this.$item = this.qt;
    console.log('item', this.$item)
    this.CreateReclamation = this.fb.group({
      contactClient: [this.$item.contactClient?.split('/')[0], Validators.required],
      nd: [this.$item.nd, Validators.required],
      login: [this.$item.login, Validators.required],
      qualificatifOSS: [this.$item.qualificatifOSS, Validators.required],
      qualificatifN2: ['', Validators.required],
      canalInitiateur: ['', Validators.required],
      canalInteractionClient: ['', Validators.required],
      commentaire: ['', Validators.required],
      formule : [this.$item.formule, Validators.required] ,
      nomClient:[this.$item.nomclient, Validators.required],
    });
    this.checkOSSAccess();
    this.loadInfoNa();
  }

  cancel(): void {
    this.activeModal.dismiss('canceled');
  }
  

  checkOSSAccess() {
      const currentActor = this._storageService.getCurrentActor();
    if (currentActor && currentActor.accessFct["Role_SAV_AFL_OSS"]) {
    this._initiatorOSS = true;
     this.$item.canalInitiateur = "OSS";
     console.log('initiateur',this._initiatorOSS)
    }
  }

  loadInfoNa() {
    const params = { isw: false, showLoader: true, nd: this.$item.nd };
    this.apiMFlow.infoNa({ request: params }).subscribe(
      (response: any) => {
        if (!response.hasError) {
          this.port = `${response.a}/${response.portRegrette}`;
        }
      },
      (error : any) => console.error(error)
    );
  }

  onSubmit() {
    if (this.CreateReclamation.valid) {
      this.checkSubmit();
    }
    this._router.navigate([`mytasks`], {});
  }

  checkSubmit() {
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
        this.statusCreate = true;
        this.ngOnSubmit(this.$item).then((value) => {
          if (value) {
            this.setSignalisation(value, this.dataSignalisationCreate);
          }
        });
      }
    });
  }

  

  setSignalisation(value: any, values: any) {
    const param = {
      user: "1",
      datas: [{
        pb: values.pb_nom,
        sro: values.pd_nom,
        offre: values.offre || ' ',
        custCode: values.custCode || ' ',
        zoneClient: values.zoneClient || ' ',
        nd: values.nd || ' ',
        nomClient: values.nomClient || ' ',
        telephone1: values.telephone1 || ' ',
        telephone2: values.telephone2 || ' ',
        qualif1: values.qualificationN1 || ' ',
        qualif2: values.qualificationN2 || ' ',
        localisationClient: values.ville || ' ',
        status: values.status || ' ',
        loginClient: values.loginClient || ' ',
        idDossier: value || ' ',
        clientId: values.ID_CLIENT || ' ',
        typeClient: values.typeClient || ' '
      }]
    };

    return new Promise((resolve, reject) => {
      this.apiMFlow.createSignalisation({ request: param, isw: false }).subscribe(
        (response: any) => {
          if (!response.hasError) {
            Swal.fire('Information', 'Signalisation crée avec Success !', 'info');
            resolve(response);
          } else {
            Swal.fire('Information', "L'ajout de la signalisation a échoué !", 'info');
          }
        },
        (error:any) => reject(error)
      );
    });
  }

  ngOnSubmit(item: any): Promise<any> {
    // const params = {
    //   taskItem: { variables: { ...this.buildTaskVariables(item) } },
    //   commentaire: { title: "Création de dossier SAV " + item.technologie, content: item.commentaire },
      documents: item.documents
    // };
    let params : any={};
  //params = new commonUtilities.RequestSw(0, 0, false, null, null, false, null, null, true);
  params.taskItem = {};
  params.taskItem.variables = {};

  params.taskItem.variables.ville = this.adresseVille;
  params.taskItem.variables.telephone1 =this. $item.contactClient;
  params.taskItem.variables.telephone2 = this.$telephone2;
  params.taskItem.variables.nd = this.$item.nd;
  params.taskItem.variables.loginClient = this.$item.login;
  params.taskItem.variables.technologie = this.$item.technologie;
  params.taskItem.variables.statusOTV = this.$item.otv;
  params.taskItem.variables.nomClient = this.$item.nomclient;
  params.taskItem.variables.password = this.$item.password;
  params.taskItem.variables.VoIP = this.$item.VoIP;
  params.taskItem.variables.IMSI = this.$item.IMSI;
  params.taskItem.variables.status = this.$item.statut;
  params.taskItem.variables.custCode = this.$item.custcode;//code de l'offre FTTH
  params.taskItem.variables.categorie = this.$item.categorie;
  params.taskItem.variables.compteClient = this.$item.typeCompteClient;
  params.taskItem.variables.dateExpiration = this.$item.dateExp;
  params.taskItem.variables.dateSuspension = this.$item.dateSusp;
  params.taskItem.variables.debit = this.$item.debit;
  params.taskItem.variables.mac = this.$item.mac;
  params.taskItem.variables.offre = this.$item.formule;

  switch (this.$item.technologie) {
    case "ADSL":
      params.taskItem.variables.APDistribution = this.$item.APDISTRIBUTION;
      params.taskItem.variables.APTransport = this.$item.APTRANSPORT;
      params.taskItem.variables.chefZone = this.$item.CHEFZONE;
      params.taskItem.variables.distribution = this.$item.DISTRIB;
      params.taskItem.variables.NE = this.$item.NE;
      params.taskItem.variables.repartiteur = this.$item.REPARTITEUR;
      params.taskItem.variables.sr = this.$item.SR;
      params.taskItem.variables.transport = this.$item.TRANSPORT;
      params.taskItem.variables.unite = this.$item.UNITE;
      params.taskItem.variables.port = this.port;
      break;
    case "FTTH":
      if (!this.commonUtilities.isNullOrEmptyValue(this.$item.zoneClient)) {
        if (this.$item.typeClient === "B2B") {
          params.taskItem.variables.chefZone = "Role_FTTH_Responsable_Zone_PRO";
          params.taskItem.variables.unite = "Role_FTTH_Technicien_PRO";
        } else {
          params.taskItem.variables.chefZone = "Role_FTTH_Responsable_Zone_" + this.$item.zoneClient;
          params.taskItem.variables.unite = "Role_FTTH_Technicien_Zone_" + this.$item.zoneClient;
        }
        params.taskItem.variables.zoneClient = this.$item.zoneClient.toLowerCase();
      }
      if (!this.commonUtilities.isNullOrEmptyValue(this.$item.jointExternItems)) {
        params.taskItem.variables.plotTransport = this.$item.jointExternItems[0].transportPlot;
        params.taskItem.variables.plotDistribution = this.$item.jointExternItems[0].distributionPlot;
        params.taskItem.variables.transport = this.$item.jointExternItems[0].tiroirTransport;
        params.taskItem.variables.distribution = this.$item.jointExternItems[0].distribution;
        params.taskItem.variables.pd_nom = this.$item.jointExternItems[0].sro;
        params.taskItem.variables.pb_nom = this.$item.jointExternItems[0].pb;
        //params.taskItem.variables.telephone1 = $item.jointExternItems[0].secondContact;
        params.taskItem.variables.telephone2 = this.$item.jointExternItems[0].secondContact;
        params.taskItem.variables.nomClient = this.$item.jointExternItems[0].nomClient;
        params.taskItem.variables.nd = this.$item.jointExternItems[0].nd;
        params.taskItem.variables.loginClient = this.$item.jointExternItems[0].login;
        params.taskItem.variables.mac = this.$item.jointExternItems[0].mac;
        params.taskItem.variables.sn = this.$item.jointExternItems[0].sn;
        params.taskItem.variables.ID_CLIENT = this.$item.jointExternItems[0].idClient.toString();
      } else {
        if (this.$item.typeClient !== "B2B") {
          params.taskItem.variables.chefZone = "Role_FTTH_Responsable_Zone_ZONE1";
          params.taskItem.variables.unite = "Role_FTTH_Technicien_Zone_ZONE1";
        }
      }
      if (!this.commonUtilities.isNullOrEmptyValue(this.$item.formule)) {
        console.log('match',this.commonUtilities.matchPriorite());
        let result : any;
        let results : any = this.commonUtilities.matchPriorite()
        result = results.filter((x: any) => x.offre === this.$item.formule)
        if (!this.commonUtilities.isNullOrEmptyValue(result)) {
          params.taskItem.variables.delai = result[0].delai;
        } else {
          params.taskItem.variables.delai = "48h";
        }
       
      }
      break;
    case "LTE":
      //$item.technologie = "LTE";
      //params.taskItem.variables.technologie = "LTE";
      params.taskItem.variables.chefZone = "Role_LTE_Responsable_Zone_ZONE1";
      params.taskItem.variables.unite = "Role_LTE_Technicien_Zone_ZONE1";
      break;
    default:
  }

  params.taskItem.variables.dateCommande = this.$item.dateCommande;
  params.taskItem.variables.validiteIN = this.$item.validiteIN;
  params.taskItem.variables.profileIN = this.$item.profileIN;
  params.taskItem.variables.creditIN = this.$item.creditIN;
  params.taskItem.variables.contrat = this.$item.contrat;
  params.taskItem.variables.creePar = this.$item.agent;
  params.taskItem.variables.typeClient = this.$item.typeClient;
  params.taskItem.variables.IP = this.$item.AdresseIP;

  params.taskItem.variables.canalInteractionClient = this.$item.canalInteractionClient;
  params.taskItem.variables.canalInitiateur = this.$item.canalInitiateur;

  params.taskItem.variables.qualificationN1 = this.$item.qualificatifN1;
  // params.taskItem.variables.qualificationN2 = this.$item.qualificatifN2.q2;
  params.taskItem.variables.qualificationN2 = this.CreateReclamation.value.qualificatifN2.q2;
  if (this.statusCreate) {
    params.taskItem.variables.cndService = this.CreateReclamation.value.qualificatifN2.assign;
    if (this.$item.qualificatifOSS) {
      params.taskItem.variables.cndService = "equipe-oss";
      params.taskItem.variables.qualificatifOSS = this.$item.qualificatifOSS;
    }
  } else {
    params.taskItem.variables.cndService = "fin";
  }

  params.commentaire = new this.dto.Commentaire();
  params.commentaire.title = "Creation de dossier SAV " +this.$item.technologie;
  params.commentaire.content = this.$item.commentaire;

  // Documents
  params.documents = this.$item.documents;

    return new Promise((resolve, reject) => {
      this.apiMFlow.createWorkcaseForSAV({ request: params }).subscribe(
        (response: any) => {
          if (response.message === null && !response.hasError) {
            resolve(response.item.key);
            Swal.fire({
              title: 'ID DOSSIER',
              html: `<div style="color:#e9573f; font-size:34px; font-weight:bold; letter-spacing: 2px;">
           ${response.item.key}
         </div>`,
              showCancelButton: true,
              allowOutsideClick: false,
            }).then(() => {
              this.activeModal.close();
            });
          } else {
            Swal.fire({
              title:'Dossier doublon',
              html: `<div style="color:#e9573f; font-size:34px; font-weight:bold; letter-spacing: 2px;">
           ${response.item.key}
         </div>`,
              showCancelButton: true,
              allowOutsideClick: false,
            }).then(() => {
              this.activeModal.close();
            });
          }
        },
        (error : any) => reject(error)
      );
    });
  }

  buildTaskVariables(item: any): any {
    return {
      ville: `${item.adresse} / ${item.ville}`,
      telephone1: item.contactClient,
      nd: item.nd,
      loginClient: item.login,
      technologie: item.technologie,
      qualificationN1: item.qualificatifN1,
      qualificationN2: item.qualificatifN2?.q2,
      canalInitiateur: item.canalInitiateur
    };
  }

  close(): void {
    this.activeModal.close();
  }
  
  createWorkcase(params: any): void {
     this.apiMFlow.createWorkcaseForSAV( { request: params }).subscribe((response : any)=> {
        if (response.message === null) {
          if (!response.hasError && !response.hasCustomError) {
            let qn2 = params.taskItem.variables.qualificationN2;
            if (
              qn2 == "Voyant internet orange" || 
              qn2 == "Absence de signal optique" || 
              qn2 == "Echec authentification" ||
              qn2 == "Coupure cable FTTH" ||
              qn2 == "Routeur connecte - pas de pages Internet"
            ) {
              //setSignalisation(response.item.key, params.taskItem.variables);
                this.dataSignalisationCreate = params.taskItem.variables;
                console.log("data for request signalisation --> ", this.dataSignalisationCreate);
               // resolve(response.item.key);
            }

              Swal.fire({
                html: `<div style="color:#e9573f; font-size:34px; font-weight:bold; letter-spacing: 2px;">
                ${response.item.key}
              </div>`,
                animation: false,
                //customClass: 'animated tada',
                allowOutsideClick: false,
                showCancelButton: true,
                confirmButtonText: 'Oui',
                cancelButtonText: 'Non',
                //allowOutsideClick: false,
              }).then((result:any)=> {     
                this.activeModal.close();
              }
              
            );
          }
        } else {
          Swal.fire({
            title: 'DOSSIER DOUBLON',
              html: `<div style="color:#e9573f; font-size:34px; font-weight:bold; letter-spacing: 2px;">
             ${response.item.key}
           </div>`,
            animation: false,
            // customClass: 'animated tada',
            allowOutsideClick: false,
            showCancelButton: true,
                confirmButtonText: 'Oui',
                cancelButtonText: 'Non',
                // allowOutsideClick: false,
          }).then((result:any) => {
            // resolve();
            this.activeModal.close();
          });
        }
      },
      function (error:any) {
        // reject(error);
      }
    );
  };
  /** creation dossier */
  attachFile(): void {
    Swal.fire({
      title: 'Confirmation',
      text: `Joindre ce(s) document(s) au dossier ?`,
      icon: 'info',
      showCancelButton: true,
      confirmButtonColor: '#f16e00',
      confirmButtonText: 'Oui',
      cancelButtonText: 'Annuler',
    }).then((choice : any) => {
      if (choice.value) {

        let data = {
          taskItem: { idDossier: this.idDossier },
          documents: this.documents
        };

        // call service
        this.isLoadingAttachFile = true;
        this._apiEngine.attachFile(data).subscribe(
          (res) => {
            this.isLoadingAttachFile = false;
            if (res && !res.hasError && !res.hasCustomError) {
              this._toastr.success('Document(s) joint(s) avec succès');
              this.activeModal.close("done");
            } else {
              this._toastr.error(
                (res.status) ? res.status.message : "",
                "Erreur, veuillez contacter l'administrateur"
              );
            }
          },
          (err) => {
            this.isLoadingAttachFile = false;
            this._toastr.error('Problême de communication', 'Erreur');
          }
        );
      } else if (choice.dismiss === Swal.DismissReason.cancel) {
        // nothing
      }
    });
  }

  /** Document dropzone definition */
  addDocument(event : any) {
    this.documents = event;
  }
  
}

