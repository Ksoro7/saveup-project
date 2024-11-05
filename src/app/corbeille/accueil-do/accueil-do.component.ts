import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DtoServicesService } from 'src/app/shared/services/dto.service';
import { CommonUtilitiesService } from 'src/app/shared/services/common-utilities.service';
import { RootScopeService } from 'src/app/shared/services/root-scope.service';
import Swal from 'sweetalert2';
import { ApiEngineServices } from 'src/app/shared/services/rest-api.service';

@Component({
  selector: 'app-accueil-do',
  templateUrl: './accueil-do.component.html',
  styleUrls: ['./accueil-do.component.scss']
})
export class AccueilDoComponent implements OnInit {
  public $item: any;

  constructor(
    private commonUtilities: CommonUtilitiesService,
    private dto: DtoServicesService,
    private route: ActivatedRoute,
    private rootScope: RootScopeService,
    private apiEngine: ApiEngineServices,
  ) {}

  ngOnInit(): void {
    // Recevoir les paramètres
    this.rootScope.on('details-task', (data: any) => {
      this.$item = data.task;
    });

    // Initialiser les valeurs si disponibles
    const item = this.route.snapshot.paramMap.get('item');
    if (item) {
      this.$item = { ...JSON.parse(item) };
      this.$item.variables.cndService = null;
      this.$item.listeResolu = this.commonUtilities.statutResolu();
    }
  }

  private $getTaskLabel(step: any): string {
    return this.dto.GetLabelTask(step);
  }

  private $goToCorbeille(param?: string): void {
    this.rootScope.broadcast('refresh-list-my-tasks', param);
  }

  public $submit($item: any): void {
    Swal.fire({
      title: 'Confirmation',
      text: "Voulez-vous exécuter cette condition de service ?",
      icon: 'info',
      showCancelButton: true,
      confirmButtonText: 'Oui',
      cancelButtonText: 'Non',
      allowOutsideClick: false,
    }).then((result) => {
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

        this.apiEngine.submitTask({ request: params }).subscribe(
          (response: any) => {
            if (!response.hasError && !response.hasCustomError) {
              this.$goToCorbeille();
            }
          },
          (error :any) => {}
        );
      }
    });
  }

  public $unlock($item: any): void {
    Swal.fire({
      title: 'Confirmation',
      text: "Voulez-vous libérer cette tâche ?",
      icon: 'info',
      showCancelButton: true,
      confirmButtonText: 'Oui',
      cancelButtonText: 'Non',
      allowOutsideClick: false,
    }).then((result) => {
      if (result.isConfirmed) {
        let params : any = {};
        //const params = new this.commonUtilities.RequestSw(0, 0, false, null, null, true, null, "Tâche libérée avec succès", true);
        params.taskItem = { ...$item };

        this.apiEngine.unlockTask({ request: params }).subscribe(
          (response: any) => {
            if (!response.hasError && !response.hasCustomError) {
              this.$goToCorbeille();
            }
          },
          (error:any) => {}
        );
      }
    });
  }

  public $save($item: any): void {
    let params : any = {};
    //const params = new this.commonUtilities.RequestSw(0, 0, false, null, null, true, null, "Tâche sauvegardée avec succès", true);
    params.taskItem = { ...$item };

    params.commentaire = new this.dto.Commentaire();
    params.commentaire.title = this.$getTaskLabel($item.etape);
    params.commentaire.content = $item.commentaire;

    this.apiEngine.saveTask({ request: params }).subscribe(
      (response: any) => {
        if (!response.hasError && !response.hasCustomError) {
          this.$goToCorbeille("save");
        }
      },
      (error : any) => {}
    );
  }
}
