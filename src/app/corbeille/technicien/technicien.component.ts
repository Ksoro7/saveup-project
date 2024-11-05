import { Component, OnInit, Inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { faComment } from '@fortawesome/free-solid-svg-icons';
import { DtoServicesService } from 'src/app/shared/services/dto.service';
import { SecurityService } from 'src/app/shared/services/security.service';
import { InfoTechniqueService } from 'src/app/shared/services/info-technique.service';
import Swal from 'sweetalert2';
import { CommonUtilitiesService } from 'src/app/shared/services/common-utilities.service';
import { ApiEngineServices, ApiMFlowService } from 'src/app/shared/services/rest-api.service';

@Component({
  selector: 'app-technicien',
  templateUrl: './technicien.component.html',
  styleUrls: ['./technicien.component.scss']
})
export class TechnicienComponent implements OnInit {
  public item: any;
  public $begin: boolean = false;
  public cg: any[] = [];
  public cs: any[] = [];

  constructor(
    private commonUtilities: CommonUtilitiesService,
    private dto: DtoServicesService,
    private moduleServiceWeb: ApiEngineServices,
    private route: ActivatedRoute,
    private security: SecurityService,
    private apiMflow: ApiMFlowService,
  ) {
    // Réception des paramètres
    this.route.params.subscribe(params => {
      this.item = JSON.parse(params['item']);
      this.item.variables.cndService = null;
    });
  }

  ngOnInit(): void {
    this.item.listeResolu = this.commonUtilities.statutResolu();
    if (this.item.variables.technologie !== 'LTE') {
      this.loadCauseGenerale();
    }
    if (this.item.variables.technologie === 'FTTH') {
      this.loadRessourcesFibreClient();
    }
  }

  // Obtenir l'étiquette de la tâche
  private getTaskLabel(step: any): string {
    return this.dto.GetLabelTask(step);
  }

  // Aller à la corbeille
  private goToCorbeille(param?: any): void {
    // Logique pour aller à la corbeille (broadcast)
  }

  public startIntervention(): void {
    this.$begin = true;
    this.updateStateRdv(6);
  }

  private updateStateRdv(actionValue: number): void {
    const params = {
      user: '1',
      datas: [
        {
          id: this.item.variables.idGestionRdv,
          rdvStatusId: actionValue
        }
      ]
    };

    this.apiMflow.updateTracking( { request: params }).subscribe
    ((response:any) => {
        if (!response) {
          Swal.fire({
            title: 'Information',
            text: 'Échec de la mise à jour du suivi',
            icon: 'info',
            allowOutsideClick: false
          });
        }
      },
      (error:any) => {}
    );
  }

  // Charger Cause Générale
  private loadCauseGenerale(): void {
    const params = { tag: 'tech' };

    this.apiMflow.listCausesGles2(
      { request: params }).subscribe 
      ((response:any) => {
        if (response && this.commonUtilities.transResponse(response)) {
          this.cg = JSON.parse(JSON.stringify(response));
        } else {
          Swal.fire({
            title: 'Information',
       text: "Échec du chargement de la cause générale",
            icon: 'info',
            allowOutsideClick: false
          });
        }
      },
      (error:any) => {}
    );
  }

  // Charger Cause Spécifique
  private loadCauseSpecifique(libelle: any): void {
    const params: any = { causeGeneral: libelle.id };

    switch (this.item.variables.technologie) {
      case 'ADSL':
        params.workflow = 'sav-adsl';
        break;
      case 'FTTH':
        params.workflow = 'sav-ftth';
        break;
      case 'WiMax':
        params.tag = 'wimax.sav';
        break;
      default:
        break;
    }

    this.apiMflow.listCausesSpecifiques(
      { request: params }).subscribe
      ((response:any) => {
        if (response && this.commonUtilities.transResponse(response)) {
          this.cs = JSON.parse(JSON.stringify(response));
        } else {
          Swal.fire({
            title: 'Information',
            text: "Échec du chargement de la cause spécifique",
            icon: 'info',
            allowOutsideClick: false
          });
        }
      },
      (error:any) => {}
    );
  }

  // Soumettre
  public submit(item: any): void {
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

        params.taskItem = JSON.parse(JSON.stringify(item));
        params.commentaire = new this.dto.Commentaire();
        params.commentaire.title = this.getTaskLabel(item.etape);
        params.commentaire.content = item.commentaire;

        this.moduleServiceWeb.submitTask({ request: params }).subscribe(
          (response :any)=> {
            if (!response.hasError && !response.hasCustomError) {
              this.goToCorbeille();
            }
          },
          (error :any) => {}
        );
      }
    });
  }

  // Déverrouiller
  public unlock(item: any): void {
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
        params.taskItem = JSON.parse(JSON.stringify(item));

        this.moduleServiceWeb.unlockTask({ request: params }).subscribe(
          (response :any)=> {
            if (!response.hasError && !response.hasCustomError) {
              this.goToCorbeille();
            }
          },
          (error :any)=> {}
        );
      }
    });
  }

  // Sauvegarder
  public save(item: any): void {
    let params : any = {};
    //const params = new this.commonUtilities.RequestSw(0, 0, false, null, null, true, null, "Tâche sauvegardée avec succès", true);
    params.taskItem = JSON.parse(JSON.stringify(item));
    params.commentaire = new this.dto.Commentaire();
    params.commentaire.title = this.getTaskLabel(item.etape);
    params.commentaire.content = item.commentaire;

    this.moduleServiceWeb.saveTask({ request: params }).subscribe(
      (response:any) => {
        if (!response.hasError && !response.hasCustomError) {
          this.updateStateRdv(7);
          this.goToCorbeille("save");
        }
      },
      (error:any) => {}
    );
  }

  // Charger les ressources fibre client
  private loadRessourcesFibreClient(): void {
    const params = {
      data: {
        nd: this.item.variables.nd
      },
      takeAll: true
    };

    this.apiMflow.getInfoTechniqueFTTH(
      { request: params }).subscribe
      ((response:any) => {
        if (!response.hasError) {
          const ressources = JSON.parse(JSON.stringify(response.jointExternItems[0]));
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

          // loadDistributionClient(); // Ajoutez ici la logique si nécessaire
        }
      },
      (error:any) => {}
    );
  }

  // Observateurs
  ngOnChanges() {
    if (this.item.causeGenerale) {
      this.item.variables.causeGenerale = this.item.causeGenerale.libelle;
      this.loadCauseSpecifique(this.item.causeGenerale);
    }
  }
}
