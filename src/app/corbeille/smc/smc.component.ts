import { Component } from '@angular/core';
import { OnInit, Input, Output, EventEmitter } from '@angular/core';
import { CommonUtilitiesService } from 'src/app/shared/services/common-utilities.service';
import { DtoServicesService } from 'src/app/shared/services/dto.service';
import { ActivatedRoute } from '@angular/router';
import Swal from 'sweetalert2';
import { ApiEngineServices, ApiMFlowService } from 'src/app/shared/services/rest-api.service';

@Component({
  selector: 'app-smc',
  templateUrl: './smc.component.html',
  styleUrls: ['./smc.component.scss']
})
export class SmcComponent {
  @Input() item: any;
  @Output() refreshListMyTasks = new EventEmitter<any>();

  constructor(
    private commonUtilities: CommonUtilitiesService,
    private dto: DtoServicesService,
    private apiEngineService: ApiEngineServices,
    private route: ActivatedRoute
    
  ) {}

  ngOnInit() {
    const itemParam = this.route.snapshot.paramMap.get('item');
    if (itemParam) {
      this.item = { ...JSON.parse(itemParam), variables: { cndService: null } };
      this.item.listeResolu = this.commonUtilities.statutResolu();
    }
  }

  private $getTaskLabel(step: any): string {
    return this.dto.GetLabelTask(step);
  }

  private $goToCorbeille(param?: string): void {
    this.refreshListMyTasks.emit(param);
  }

  submit(item: any): void {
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
        if (!this.commonUtilities.isNullOrEmptyValue(item.resolu)) {
          item.variables.resolu = item.resolu.value;
        }
        params.taskItem = { ...item };
        params.commentaire = { title: this.$getTaskLabel(item.etape), content: item.commentaire };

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
      text: "Voulez-vous libérer cette tâche ? ",
      icon: 'info',
      showCancelButton: true,
      confirmButtonText: 'Oui',
      cancelButtonText: 'Non',
      allowOutsideClick: false,
    }).then((result) => {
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
    params.commentaire = { title: this.$getTaskLabel(item.etape), content: item.commentaire };

    this.apiEngineService.saveTask({ request: params }).subscribe((response:any) => {
      if (!response.hasError && !response.hasCustomError) {
        this.$goToCorbeille("save");
      }
    });
  }
}


