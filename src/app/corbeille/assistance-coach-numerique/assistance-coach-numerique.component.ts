import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonUtilitiesService } from 'src/app/shared/services/common-utilities.service';
import { DtoServicesService } from 'src/app/shared/services/dto.service';
import { ApiEngineServices } from 'src/app/shared/services/rest-api.service';
import { SecurityService } from 'src/app/shared/services/security.service';
import { Subject } from 'rxjs';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-assistance-coach-numerique',
  templateUrl: './assistance-coach-numerique.component.html',
  styleUrls: ['./assistance-coach-numerique.component.scss']
})
export class AssistanceCoachNumeriqueComponent implements OnInit {
  $item: any;
  private detailsTask$ = new Subject<any>();

  constructor(
    private commonUtilities: CommonUtilitiesService,
    private dto: DtoServicesService,
    private route: ActivatedRoute,
    private security: SecurityService,
    private apiEngineService : ApiEngineServices
  ) {
    // Écoute de l'événement 'details-task' pour recevoir les données de tâche
    this.detailsTask$.subscribe(data => {
      this.$item = data.task;
    });
  }

  ngOnInit(): void {
    const item = this.route.snapshot.paramMap.get('item');
    if (item && !this.commonUtilities.isNullOrEmptyValue(item)) {
      this.$item = JSON.parse(item);
      this.$item.variables.cndService = null;
      this.$item.listeResolu = this.commonUtilities.statutResolu();
    }
  }

  $getTaskLabel(step: string): string {
    return this.dto.GetLabelTask(step);
  }

  $goToCorbeille(param?: string): void {
    // Émet l'événement de rafraîchissement des tâches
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
    }).then(result => {
      if (result.isConfirmed) {
        let params : any = {};
        //const params = new this.commonUtilities.RequestSw(0, 0, false, null, null, true, null, "Tâche validée avec succès", true);
        
        if (!this.commonUtilities.isNullOrEmptyValue($item.resolu)) {
          $item.variables.resolu = $item.resolu.value;
        }
        params.taskItem = { ...$item };
        params.commentaire = new this.dto.Commentaire();
        params.commentaire.title = this.$getTaskLabel($item.etape);
        params.commentaire.content = $item.commentaire;

        this.apiEngineService.submitTask({ request: params }).subscribe(response => {
          if (!response.hasError && !response.hasCustomError) {
            this.$goToCorbeille();
          }
        });
      }
    });
  }
  $unlock($item: any): void {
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
        
        params.taskItem = { ...$item };

        this.apiEngineService.unlockTask({ request: params }).subscribe(response => {
          if (!response.hasError && !response.hasCustomError) {
            this.$goToCorbeille();
          }
        });
      }
    });
  }
  $save($item: any): void {
    let params : any = {};
    //const params = new this.commonUtilities.RequestSw(0, 0, false, null, null, true, null, "Tâche sauvegardée avec succès", true);
    
    params.taskItem = { ...$item };
    params.commentaire = new this.dto.Commentaire();
    params.commentaire.title = this.$getTaskLabel($item.etape);
    params.commentaire.content = $item.commentaire;

    this.apiEngineService.saveTask({ request: params }).subscribe(response => {
      if (!response.hasError && !response.hasCustomError) {
        this.$goToCorbeille("save");
      }
    });
  }
}
