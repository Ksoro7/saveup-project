import { Component } from '@angular/core';
import {  OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonUtilitiesService } from 'src/app/shared/services/common-utilities.service';
import { DtoServicesService } from 'src/app/shared/services/dto.service';
import { ApiEngineServices, ApiMFlowService } from 'src/app/shared/services/rest-api.service';
import { SecurityService } from 'src/app/shared/services/security.service';

import Swal from 'sweetalert2';

@Component({
  selector: 'app-technicien-bl-fibre',
  templateUrl: './technicien-bl-fibre.component.html',
  styleUrls: ['./technicien-bl-fibre.component.scss']
})
export class TechnicienBlFibreComponent implements OnInit, OnDestroy {
  $begin = false;
  item: any = {}; 
 cs:any;
 cg:any;
  constructor(
    private commonUtilities: CommonUtilitiesService,
    private dto: DtoServicesService,
    private apiEngineService: ApiEngineServices,
    private route: ActivatedRoute,
    private security: SecurityService,
    private apiMflow :ApiMFlowService
   
  ) { }

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      if (params['item']) {
        this.item = JSON.parse(params['item']);
        this.item.variables.cndService = null;
      }
    });

    this.item.listeResolu = this.commonUtilities.statutResolu();
    if (this.item.variables.technologie !== 'LTE') {
      this.loadCauseGenerale();
    }
    if (this.item.variables.technologie === "FTTH") {
      this.loadRessourcesFibreClient();
    }
  }

  ngOnDestroy(): void {
    // Clean up subscriptions if needed
  }

  $startIntervention(): void {
    this.$begin = true;
    // updateStateRdv(6);
  }

  private getTaskLabel(step: any): string {
    return this.dto.GetLabelTask(step);
  }

  private goToCorbeille(param: any): void {
    // Émettre un événement pour rafraîchir la liste des tâches
  }

  private updateStateRdv(actionValue: number): void {
    const params = {
      user: "1",
      datas: [
        {
          id: this.item.variables.idGestionRdv,
          rdvStatusId: actionValue
        }
      ]
    };

    this.apiMflow.updateTracking({ request: params }).subscribe(
      (response:any) => {
        if (!response) {
          Swal.fire({
            title: 'Information',
            text: "Echec update tracking",
            icon: 'info',
            allowOutsideClick: false
          });
        }
      },
      (error:any) => { }
    );
  }

  private loadCauseGenerale(): void {
    const params = { tag: "tech" };

    this.apiMflow.listCausesGles2({ request: params }).subscribe(
      (response:any) => {
        if (response && this.commonUtilities.transResponse(response)) {
          this.cg = JSON.parse(JSON.stringify(response));; 
        } else {
          Swal.fire({
            title: 'Information',
            text: "Echec chargement cause générale",
            icon: 'info',
            allowOutsideClick: false
          });
        }
      },
      (error :any)=> { }
    );
  }

  private loadCauseSpecifique(libelle: any): void {
    const params: any = {};
    params.causeGeneral = libelle.id;

    switch (this.item.variables.technologie) {
      case "ADSL":
        params.workflow = "sav-adsl";
        break;
      case "FTTH":
        params.workflow = "sav-ftth";
        break;
      case "WiMax":
        params.tag = "wimax.sav";
        break;
      default:
    }

    this.apiMflow .listCausesSpecifiques({ request: params }).subscribe(
      (response:any) => {
        if (response && this.commonUtilities.transResponse(response)) {
          this.cs = JSON.parse(JSON.stringify(response));; 
        } else {
          Swal.fire({
            title: 'Information',
            text: "Echec Chargement cause Spécifique",
            icon: 'info',
            allowOutsideClick: false
          });
        }
      },
      (error :any)=> { }
    );
  }

  submit(item: any): void {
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
        if (!this.commonUtilities.isNullOrEmptyValue(item.resolu)) {
          item.variables.resolu = item.resolu.value;
        }

        params.taskItem = { ...item }; 
        params.commentaire = new this.dto.Commentaire();
        params.commentaire.title = this.getTaskLabel(item.etape);
        params.commentaire.content = item.commentaire;

        this.apiEngineService.submitTask({ request: params }).subscribe(
          (response:any) => {
            if (!response.hasError && !response.hasCustomError) {
              this.goToCorbeille('params');
            }
          },
          (error:any) => { }
        );
      }
    });
  }

  $unlock(item: any): void {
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
        params.taskItem = { ...item }; // Utilisez une copie

        this.apiEngineService.unlockTask({ request: params }).subscribe(
         ( response:any) => {
            if (!response.hasError && !response.hasCustomError) {
              this.goToCorbeille('');
            }
          },
         (error:any) => { }
        );
      }
    });
  }

  $save(item: any): void {
    let params : any = {};
    //const params = new this.commonUtilities.RequestSw(0, 0, false, null, null, true, null, "Tâche sauvegardée avec succès", true);
    params.taskItem = { ...item }; // Utilisez une copie
    params.commentaire = new this.dto.Commentaire();
    params.commentaire.title = this.getTaskLabel(item.etape);
    params.commentaire.content = item.commentaire;

    this.apiEngineService.saveTask({ request: params }).subscribe(
      (response :any)=> {
        if (!response.hasError && !response.hasCustomError) {
          this.goToCorbeille("save");
        }
      },
      (error:any) => { }
    );
  }

  private loadRessourcesFibreClient(): void {
    const params = {
      data: { nd: this.item.variables.nd },
      takeAll: true
    };

    this.apiMflow.getInfoTechniqueFTTH({ request: params }).subscribe(
      (response:any) => {
        if (!response.hasError) {
          const ressources = response.jointExternItems[0]; 
          this.item.variables.pd_nom = ressources.sro;
          this.item.variables.pd_nom_tiroir = ressources.tiroirTransport;
          this.item.variables.plotTransport = ressources.transportPlot;
          this.item.variables.pd_typ = ressources.typeSro;
          this.item.variables.objectName = ressources.port;
          this.item.variables.cb = ressources.cbNom;
          this.item.variables.cb_color = ressources.cbColorLib;
          this.item.variables.pb_color = ressources.couleurBrin;
          this.item.variables.jarretiere = ressources.jarretiere;
          this.item.variables.pb_cassette = ressources.pbCassette;
          this.item.variables.pb_fibre = ressources.brin.toString();
          this.item.variables.pb_nom = ressources.pb;
          this.item.variables.pd_nom_tiroir = ressources.distribution;
          this.item.variables.plotressources = ressources.distributionPlot;
          this.item.variables.pto = ressources.ptoNom;
          this.item.variables.pto_color = ressources.ptoColorLib;
          this.item.variables.site = ressources.siteDistribution;
        }
      },
      (error :any)=> { }
    );
  }
}
