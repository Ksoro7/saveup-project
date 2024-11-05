import { Component, OnInit, Inject, Input } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { CommonUtilitiesService} from '../../services/common-utilities.service';
import{ InfoTechniqueService} from '../../services/info-technique.service';
import {DercoService} from '../../services/derco.service';
import {SecurityService} from '../../services/security.service';
import { DtoServicesService } from '../../services/dto.service';


import Swal from 'sweetalert2';
import { ApiMFlowService } from '../../services/rest-api.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-create-reclamation',
  templateUrl: 'create-reclamation.component.html',
  styleUrls: ['create-reclamation.component.scss']
})
export class CreateReclamationComponent implements OnInit {
  CreateReclamation: FormGroup;
  item: any;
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
    private dercoServices: DercoService,
    private apiMFlow : ApiMFlowService,
    private infoTechnique: InfoTechniqueService,
    public dialogRef: MatDialogRef<CreateReclamationComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    this.item = data;
    this.CreateReclamation = this.fb.group({
      contactClient: [this.item.contactClient.split('/')[0], Validators.required],
      nd: [this.item.nd, Validators.required],
      login: [this.item.login, Validators.required],
      qualificatifOSS: [''],
      canalInitiateur: [''],
      qualificatifN2: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.checkOSSAccess();
    this.loadInfoNa();
  }
  
  cancel(): void {
    this.activeModal.dismiss('canceled');
  }
  

  checkOSSAccess() {
    const actor = this.security.GetCurrentActor();
    if (actor && actor.accessFct["Role_SAV_AFL_OSS"]) {
      this._initiatorOSS = true;
      this.item.canalInitiateur = "OSS";
    }
  }

  loadInfoNa() {
    const params = { isw: false, showLoader: true, nd: this.item.nd };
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
        this.ngOnSubmit(this.item).then((value) => {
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
    const params = {
      taskItem: { variables: { ...this.buildTaskVariables(item) } },
      commentaire: { title: "Création de dossier SAV " + item.technologie, content: item.commentaire },
      documents: item.documents
    };

    return new Promise((resolve, reject) => {
      this.apiMFlow.createWorkcaseForSAV({ request: params }).subscribe(
        (response: any) => {
          if (response.message === null && !response.hasError) {
            resolve(response.item.key);
            this.close();
          } else {
            Swal.fire('DOSSIER DOUBLON', response.message, 'warning');
            resolve(null);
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
    this.dialogRef.close();
  }
}
