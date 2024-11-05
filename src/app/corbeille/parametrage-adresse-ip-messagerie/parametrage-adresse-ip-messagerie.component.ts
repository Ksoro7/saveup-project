import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonUtilitiesService } from 'src/app/shared/services/common-utilities.service';
import { DtoServicesService } from 'src/app/shared/services/dto.service';
import { ActivatedRoute } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';
import Swal from 'sweetalert2';
import { ApiEngineServices } from 'src/app/shared/services/rest-api.service';

@Component({
  selector: 'app-parametrage-adresse-ip-messagerie',
  templateUrl: './parametrage-adresse-ip-messagerie.component.html',
  styleUrls: ['./parametrage-adresse-ip-messagerie.component.scss']
})
export class ParametrageAdresseIpMessagerieComponent implements OnInit, OnDestroy{

  private unsubscribe$ = new Subject<void>();
  public $item: any; 
  constructor(
    private commonUtilities: CommonUtilitiesService,
    private dto: DtoServicesService,
    private route: ActivatedRoute,
    private apiEngineService:ApiEngineServices
  ) {}

  // Recevoir les paramètres
  ngOnInit(): void {
    this.route.params.pipe(takeUntil(this.unsubscribe$)).subscribe((params:any) => {
      if (params.item) {
        this.$item = JSON.parse(params.item);
        this.$item.variables.cndService = null;
        this.$item.listeResolu = this.commonUtilities.statutResolu();
      }
    });
  }

  // Libérer la mémoire
  ngOnDestroy(): void {
    this.unsubscribe$.next();
    this.unsubscribe$.complete();
  }

  // Obtenir le label de la tâche
  private getTaskLabel(step: any): string {
    return this.dto.GetLabelTask(step);
  }

  // Aller à la corbeille
  private goToCorbeille(param?: any): void {
    // Émettre un événement pour rafraîchir la liste des tâches
    // Vous pouvez utiliser un service de gestion d'état ou un EventEmitter ici
  }

  // Soumettre
  public submit($item: any): void {
    Swal.fire({
      title: 'Confirmation',
      text: "Voulez-vous exécuter cette condition de service ?",
      icon: 'info',
      showCancelButton: true,
      confirmButtonText: 'Oui',
      cancelButtonText: 'Non',
      allowOutsideClick: false,
    }).then(result => {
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

        this.apiEngineService.submitTask({ request: params }).subscribe((response:any) => {
          if (!response.hasError && !response.hasCustomError) {
            this.goToCorbeille();
          }
        }, (error:any) => {
          // Gérer l'erreur
        });
      }
    });
  }

  // Déverrouiller
  public unlock($item: any): void {
    Swal.fire({
      title: 'Confirmation',
      text: "Voulez-vous libérer cette tâche ? ",
      icon: 'info',
      showCancelButton: true,
      confirmButtonText: 'Oui',
      cancelButtonText: 'Non',
      allowOutsideClick: false,
    }).then(result => {
      if (result.isConfirmed) {
        let params : any = {};
        //const params = new this.commonUtilities.RequestSw(0, 0, false, null, null, true, null, "Tâche libérée avec succès", true);
        params.taskItem = { ...$item };

        this.apiEngineService.unlockTask({ request: params }).subscribe((response:any) => {
          if (!response.hasError && !response.hasCustomError) {
            this.goToCorbeille();
          }
        }, (error:any) => {
          // Gérer l'erreur
        });
      }
    });
  }

  // Sauvegarder
  public save($item: any): void {
    let params : any = {};
    //const params = new this.commonUtilities.RequestSw(0, 0, false, null, null, true, null, "Tâche sauvegardée avec succès", true);
    params.taskItem = { ...$item };
    params.commentaire = new this.dto.Commentaire();
    params.commentaire.title = this.getTaskLabel($item.etape);
    params.commentaire.content = $item.commentaire;

    this.apiEngineService.saveTask({ request: params }).subscribe((response:any) => {
      if (!response.hasError && !response.hasCustomError) {
        this.goToCorbeille();
      }
    }, (error:any) => {
      // Gérer l'erreur
    });
  }

}
