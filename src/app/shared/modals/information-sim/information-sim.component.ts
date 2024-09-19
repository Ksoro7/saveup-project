import { Component, OnInit } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { ToastrService } from 'ngx-toastr';
import { ApiMFlowService } from '../../services/rest-api.service';
import { Utilities } from '../../services/utilities.service';

@Component({
  selector: 'app-information-sim',
  templateUrl: './information-sim.component.html',
  styleUrls: ['./information-sim.component.scss'],
})
export class InformationSimComponent implements OnInit {
  //
  numValue: string = '';
  infoSIM: any = {
    compteClient: '',
    contrat: '',
    nom: '',
    dateCreation: '',
    ratePlan: '',
    formule: '',
    sim: '',
    imsi: '',
    puk: '',
    pin: '',
    statut: '',
    lot: '',
  };

  // loader
  isHttpLoader: boolean = false;

  constructor(
    public _activeModal: NgbActiveModal,
    public _util: Utilities,
    private _toastr: ToastrService,
    private _apiMflow: ApiMFlowService
  ) {}

  ngOnInit(): void {}

  /** get info SIM */
  getInfoSIM(numero: string): void {
    // valid last form
    if (this._util.isNullOrEmpty(numero)) {
      return;
    }

    // call api
    this.infoSIM = {};
    this.isHttpLoader = true;

    const params = {
      data: {
        msisdn: numero
      }
    };

    this._apiMflow.getInfosNumero(params).subscribe(
      (response) => {
        if (response && !response.hasError) {
          if(response.status?.code == 928) {
            this._toastr.info(response.status?.message, 'Oops !');
          } else {
          this.infoSIM = {
            // compteClient: response.items[0]?.compteClient,
            // nom: response.items[0]?.nom,
            compteClient: "***********",
            nom: "***********",
            contrat: response.items[0]?.customerID,
            dateCreation: response.items[0]?.dateCreation,
            ratePlan: response.items[0]?.ratePlan,
            formule: response.items[0]?.formule,
            sim: response.items[0]?.sim,
            imsi: response.items[0]?.imsi,
            puk: response.items[0]?.puk,
            pin: response.items[0]?.pin,
            statut: response.items[0]?.statuts,
            lot: response.items[0]?.lot
          }
        }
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
  }
}
