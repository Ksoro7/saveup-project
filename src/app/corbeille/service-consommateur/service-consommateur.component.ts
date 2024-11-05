import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonUtilitiesService } from 'src/app/shared/services/common-utilities.service';
import { DtoServicesService } from 'src/app/shared/services/dto.service';
import { SecurityService } from 'src/app/shared/services/security.service';
import { Subject } from 'rxjs';
import Swal from 'sweetalert2';
import { ApiEngineServices } from 'src/app/shared/services/rest-api.service';

@Component({
  selector: 'app-service-consommateur',
  templateUrl: './service-consommateur.component.html',
})
export class ServiceConsommateurComponent implements OnInit {
  $item: any;
  private refreshTaskListSubject = new Subject<string>();

  constructor(
    private commonUtilities: CommonUtilitiesService,
    private dto: DtoServicesService,
    private route: ActivatedRoute,
    private apiEngineService:ApiEngineServices,
    private security: SecurityService
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const itemParam = params.get('item');
      if (itemParam) {
        this.$item = JSON.parse(itemParam);
        this.$item.variables.cndService = null;
        this.$item.listeResolu = this.commonUtilities.statutResolu();
      }
    });
  }

  getTaskLabel(step: string): string {
    return this.dto.GetLabelTask(step);
  }

  goToCorbeille(param?: string): void {
    this.refreshTaskListSubject.next(param || '');
  }

  submit($item: any): void {
    Swal.fire({
      title: 'Confirmation',
      text: 'Voulez-vous exécuter cette condition de service ?',
      icon: 'info',
      showCancelButton: true,
      confirmButtonText: 'Oui',
      cancelButtonText: 'Non',
      allowOutsideClick: false,
    }).then(result => {
      if (result.isConfirmed) {
        let params : any = {};
        //const params = new this.commonUtilities.RequestSw(0, 0, false, null, null, true, null, 'Tâche validée avec succès', true);

        if (!this.commonUtilities.isNullOrEmptyValue($item.resolu)) {
          $item.variables.resolu = $item.resolu.value;
        }

        params.taskItem = { ...$item };
        params.commentaire = new this.dto.Commentaire();
        params.commentaire.title = this.getTaskLabel($item.etape);
        params.commentaire.content = $item.commentaire;

        this.apiEngineService.submitTask({ request: params }).subscribe((response :any)=> {
          if (!response.hasError && !response.hasCustomError) {
            this.goToCorbeille();
          }
        });
      }
    });
  }

  unlock($item: any): void {
    Swal.fire({
      title: 'Confirmation',
      text: 'Voulez-vous libérer cette tâche ? ',
      icon: 'info',
      showCancelButton: true,
      confirmButtonText: 'Oui',
      cancelButtonText: 'Non',
      allowOutsideClick: false,
    }).then(result => {
      if (result.isConfirmed) {
        let params : any = {};
        //const params = new this.commonUtilities.RequestSw(0, 0, false, null, null, true, null, 'Tâche libérée avec succès', true);
        params.taskItem = { ...$item };

        this.apiEngineService.unlockTask({ request: params }).subscribe((response:any) => {
          if (!response.hasError && !response.hasCustomError) {
            this.goToCorbeille();
          }
        });
      }
    });
  }

  save($item: any): void {
    let params : any = {};
    //const params = new this.commonUtilities.RequestSw(0, 0, false, null, null, true, null, 'Tâche sauvegardée avec succès', true);
    params.taskItem = { ...$item };
    params.commentaire = new this.dto.Commentaire();
    params.commentaire.title = this.getTaskLabel($item.etape);
    params.commentaire.content = $item.commentaire;

    this.apiEngineService.saveTask({ request: params }).subscribe((response:any) => {
      if (!response.hasError && !response.hasCustomError) {
        this.goToCorbeille('save');
      }
    });
  }
}
