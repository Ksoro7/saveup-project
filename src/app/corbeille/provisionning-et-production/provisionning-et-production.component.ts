import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';
import { CommonUtilitiesService } from 'src/app/shared/services/common-utilities.service';
import { DtoServicesService } from 'src/app/shared/services/dto.service';
import { ApiEngineServices, ApiMFlowService } from 'src/app/shared/services/rest-api.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-provisionning-et-production',
  templateUrl: './provisionning-et-production.component.html',
  styleUrls: ['./provisionning-et-production.component.scss']
})
export class ProvisionningEtProductionComponent implements OnInit, OnDestroy {
  $item: any;
  private destroy$ = new Subject<void>();

  constructor(
    private route: ActivatedRoute,
    private commonUtilities: CommonUtilitiesService,
    private dto: DtoServicesService,
    private apiEngineService:ApiEngineServices,
    private apiMflow:ApiMFlowService
  ) {}
  ngOnInit(): void {
    this.route.params.subscribe((params:any) => {
      if (params.item) {
        this.$item = JSON.parse(params.item);
        this.$item.variables.cndService = null;
        this.$item.listeResolu = this.commonUtilities.statutResolu();

        if (this.$item.variables.technologie === 'FTTH') {
          this.loadRessourcesFibreClient();
        }
      }
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
  private loadRessourcesFibreClient(): void {
    const params = {
      data: {
        nd: this.$item.variables.nd
      },
      takeAll: true
    };

    this.apiMflow.getInfoTechniqueFTTH({ request: params })
      .pipe(takeUntil(this.destroy$))
      .subscribe((response:any) => {
        if (!response.hasError) {
          const ressources = { ...response.jointExternItems[0] };
          this.$item.variables.pd_nom = ressources.sro;
          this.$item.variables.pd_nom_tiroir = ressources.tiroirTransport;
          this.$item.variables.plotTransport = ressources.transportPlot;
          this.$item.variables.pd_typ = ressources.typeSro;
          this.$item.variables.objectName = ressources.port;
          this.$item.variables.cb = ressources.cbNom;
          this.$item.variables.cb_color = ressources.cbColorLib;
          this.$item.variables.pb_color = ressources.couleurBrin;
          this.$item.variables.jarretiere = ressources.jarretiere;
          this.$item.variables.pb_cassette = ressources.pbCassette;
          this.$item.variables.pb_fibre = ressources.brin.toString();
          this.$item.variables.pb_nom = ressources.pb;
          this.$item.variables.pd_nom_tiroir = ressources.distribution;
          this.$item.variables.plotressources = ressources.distributionPlot;
          this.$item.variables.pto = ressources.ptoNom;
          this.$item.variables.pto_color = ressources.ptoColorLib;
          this.$item.variables.site = ressources.siteDistribution;
        }
      }, (error:any) => {
        // Gérer l'erreur si nécessaire
      });
  }
  $submit($item: any): void {
    Swal.fire({
      title: 'Confirmation',
      text: "Voulez-vous exécuter cette condition de service ?",
      icon: 'info',
      showCancelButton: true,
      confirmButtonText: 'Oui',
      cancelButtonText: 'Non',
      allowOutsideClick: false
    }).then((result) => {
      if (result.isConfirmed) {
        let params : any = {};
        //const params = new this.commonUtilities.RequestSw(0, 0, false, null, null, true, null, "Tâche validée avec succès", true);
        
        if (!this.commonUtilities.isNullOrEmptyValue($item.resolu)) {
          $item.variables.resolu = $item.resolu.value;
        }
        params.taskItem = { ...$item };
        params.commentaire = new this.dto.Commentaire();
        params.commentaire.title = this.getTaskLabel($item.etape);
        params.commentaire.content = $item.commentaire;

        this.apiEngineService.submitTask({ request: params })
          .subscribe((response:any) => {
            if (!response.hasError && !response.hasCustomError) {
              this.goToCorbeille();
            }
          }, (error:any) => {
            // Gérer l'erreur si nécessaire
          });
      }
    });
  }
  $unlock($item: any): void {
    Swal.fire({
      title: 'Confirmation',
      text: "Voulez-vous libérer cette tâche ? ",
      icon: 'info',
      showCancelButton: true,
      confirmButtonText: 'Oui',
      cancelButtonText: 'Non',
      allowOutsideClick: false
    }).then((result:any) => {
      if (result.isConfirmed) {
        let params : any = {};
        //const params = new this.commonUtilities.RequestSw(0, 0, false, null, null, true, null, "Tâche libérée avec succès", true);
        params.taskItem = { ...$item };
        
        this.apiEngineService.unlockTask({ request: params })
          .subscribe((response:any) => {
            if (!response.hasError && !response.hasCustomError) {
              this.goToCorbeille();
            }
          }, (error:any) => {
            // Gérer l'erreur si nécessaire
          });
        }
      });
    }
  
    $save($item: any): void {
      let params : any = {};
      //const params = new this.commonUtilities.RequestSw(0, 0, false, null, null, true, null, "Tâche sauvegardée avec succès", true);
      params.taskItem = { ...$item };
      params.commentaire = new this.dto.Commentaire();
      params.commentaire.title = this.getTaskLabel($item.etape);
      params.commentaire.content = $item.commentaire;
  
      this.apiEngineService.saveTask({ request: params })
        .subscribe((response:any) => {
          if (!response.hasError && !response.hasCustomError) {
            this.goToCorbeille("save");
          }
        }, (error:any) => {
          // Gérer l'erreur si nécessaire
        });
    }
    private getTaskLabel(step: any): string {
      return this.dto.GetLabelTask(step);
    }
  
    private goToCorbeille(param?: any): void {
      // Logique pour aller à la corbeille
    }
}
