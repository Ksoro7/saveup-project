import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import Swal from 'sweetalert2';
import { CommonUtilitiesService } from 'src/app/shared/services/common-utilities.service';
import { DtoServicesService } from 'src/app/shared/services/dto.service';
import { ApiEngineServices } from 'src/app/shared/services/rest-api.service';

@Component({
  selector: 'app-tmc-application',
  templateUrl: './tmc-application.component.html',
  styleUrls: ['./tmc-application.component.scss']
})
export class TmcApplicationComponent implements OnInit {
  public item: any;

  constructor(
    private commonUtilities: CommonUtilitiesService,
    private dto: DtoServicesService,
    private apiEngineService: ApiEngineServices,
    private route: ActivatedRoute

  ) {}

  ngOnInit(): void {
    const itemParam = this.route.snapshot.paramMap.get('item');
    if (itemParam) {
      this.item = JSON.parse(itemParam);
      this.item.variables.cndService = null;
      this.item.listeResolu = this.commonUtilities.statutResolu();
    }

    // Listen for task details event
    //this.commonUtilities.on('detail-task').subscribe((data: any) => {
      //this.$item = data.task;
   // });
  }

  private $getTaskLabel(step: string): string {
    return this.dto.GetLabelTask(step);
  }

  private $goToCorbeille(param?: any): void {
    //this.commonUtilities.broadcast('refresh-list-my-tasks')(param);
  }

  public submit($item: any): void {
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
        // const params = new this.commonUtilities.RequestSw(
        //   0, 0, false, null, null, true, null, "Tâche validée avec succès", true
        // );
        if (!this.commonUtilities.isNullOrEmptyValue($item.resolu)) {
          $item.variables.resolu = $item.resolu.value;
        }
        
        params.taskItem = { ...$item };
        params.commentaire = new this.dto.Commentaire();
        params.commentaire.title = this.$getTaskLabel($item.etape);
        params.commentaire.content = $item.commentaire;

        this.apiEngineService.submitTask({ request: params }).subscribe({
          next: (response: any) => {
            if (!response.hasError && !response.hasCustomError) {
              this.$goToCorbeille();
            }
          },
          error: (error: any) => {
            console.error(error);
          }
        });
      }
    });
  }

  public $unlock($item: any): void {
    Swal.fire({
      title: 'Confirmation',
      text: "Voulez-vous libérer cette tâche ? ",
      icon: 'info',
      showCancelButton: true,
      confirmButtonText: 'Oui',
      cancelButtonText: 'Non',
      allowOutsideClick: false
    }).then(result => {
      if (result.isConfirmed) {
        let params : any = {};
        // const params = new this.commonUtilities.RequestSw(
        //   0, 0, false, null, null, true, null, "Tâche libérée avec succès", true
        // );
        params.taskItem = { ...$item };
        
        this.apiEngineService.unlockTask({ request: params }).subscribe({
          next: (response: any) => {
            if (!response.hasError && !response.hasCustomError) {
              this.$goToCorbeille();
            }
          },
          error: (error: any) => {
            console.error(error);
          }
        });
      }
    });
  }

  public $save($item: any): void {
    let params : any = {};
    // const params = new this.commonUtilities.RequestSw(
    //   0, 0, false, null, null, true, null, "Tâche sauvegardée avec succès", true
    // );
    params.taskItem = { ...$item };

    params.commentaire = new this.dto.Commentaire();
    params.commentaire.title = this.$getTaskLabel($item.etape);
    params.commentaire.content = $item.commentaire;

    this.apiEngineService.saveTask({ request: params }).subscribe({
      next: (response: any) => {
        if (!response.hasError && !response.hasCustomError) {
          this.$goToCorbeille("save");
        }
      },
      error: (error: any) => {
        console.error(error);
      }
    });
  }
}
