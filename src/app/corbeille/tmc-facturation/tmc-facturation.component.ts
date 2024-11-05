import { Component, OnInit, Input } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonUtilitiesService } from 'src/app/shared/services/common-utilities.service';
import { DtoServicesService } from 'src/app/shared/services/dto.service';
import { SecurityService } from 'src/app/shared/services/security.service';
import { Subject } from 'rxjs';
import Swal from 'sweetalert2';
import { ApiEngineServices } from 'src/app/shared/services/rest-api.service';

@Component({
  selector: 'app-tmc-facturation',
  templateUrl: './tmc-facturation.component.html',
  styleUrls: ['./tmc-facturation.component.scss']
})
export class TmcFacturationComponent implements OnInit {
  
  item: any = {};
  private refreshList$ = new Subject<any>();

  constructor(
    private commonUtilities: CommonUtilitiesService,
    private dto: DtoServicesService,
    private route: ActivatedRoute,
    private security: SecurityService,
    private apiEngineService : ApiEngineServices
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      if (params['item']) {
        this.item = { ...JSON.parse(params['item']) };
        this.item.variables.cndService = null;
        this.item.listeResolu = this.commonUtilities.statutResolu();
      }
    });
    
    // Écoute des événements pour des détails de tâche
    this.refreshList$.subscribe(data => {
      this.item = data.task;
    });
  }

  private $getTaskLabel(step: number): string {
    return this.dto.GetLabelTask(step);
  }

  private $goToCorbeille(param?: any): void {
    this.refreshList$.next(param);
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
        //const params = new this.commonUtilities.RequestSw(0, 0, false, null, null, true, null, "Tâche validée avec succès", true);
        let params : any = {};
          if (!this.commonUtilities.isNullOrEmptyValue(item.resolu)) {
          item.variables.resolu = item.resolu.value;
        }

        params.taskItem = { ...item };
        params.commentaire = new this.dto.Commentaire();
        params.commentaire.title = this.$getTaskLabel(item.etape);
        params.commentaire.content = item.commentaire;

        this.apiEngineService.submitTask({ request: params }).subscribe((response:any) => {
          if (!response.hasError && !response.hasCustomError) {
            this.$goToCorbeille();
          }
        });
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
        
        params.taskItem = { ...item };

        this.apiEngineService.unlockTask({ request: params }).subscribe((response:any) => {
          if (!response.hasError && !response.hasCustomError) {
            this.$goToCorbeille();
          }
        });
      }
    });
  }

  $save(item: any): void {
    let params : any = {};
    //const params = new this.commonUtilities.RequestSw(0, 0, false, null, null, true, null, "Tâche sauvegardée avec succès", true);
    params.taskItem = { ...item };
    
    params.commentaire = new this.dto.Commentaire();
    params.commentaire.title = this.$getTaskLabel(item.etape);
    params.commentaire.content = item.commentaire;

    this.apiEngineService.saveTask({ request: params }).subscribe((response:any) => {
      if (!response.hasError && !response.hasCustomError) {
        this.$goToCorbeille("save");
      }
    });
  }
}
