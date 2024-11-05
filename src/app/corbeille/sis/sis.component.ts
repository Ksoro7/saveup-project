import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonUtilitiesService } from 'src/app/shared/services/common-utilities.service';
import { ApiEngineServices } from 'src/app/shared/services/rest-api.service'
import { ApiMFlowService } from 'src/app/shared/services/rest-api.service';
import { DtoServicesService } from 'src/app/shared/services/dto.service';
import  Swal from 'sweetalert2';

@Component({
  selector: 'app-sis',
  templateUrl: './sis.component.html',
  styleUrls: ['./sis.component.scss']
})
export class SisComponent implements OnInit {
  public item: any;

  constructor(
    private commonUtilities: CommonUtilitiesService,
    private dto: DtoServicesService,
    private route: ActivatedRoute,
    private apiEngineService:ApiEngineServices
  ) {}

  ngOnInit(): void {
    const itemParam = this.route.snapshot.paramMap.get('item');
    if (itemParam) {
      this.item = JSON.parse(itemParam);
      this.item.variables.cndService = null;
      this.item.listeResolu = this.commonUtilities.statutResolu();
    }
  }

  getTaskLabel(step: string): string {
    return this.dto.GetLabelTask(step);
  }

  goToCorbeille(param?: string): void {
    // Logic to broadcast an event
  }

  submit(): void {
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
       // const params = this.commonUtilities.RequestSw(
         // {
          //message: "Tâche validée avec succès",
         // taskItem: { ...this.item },
          //commentaire: {
           // title: this.getTaskLabel(this.item.etape),
           // content: this.item.commentaire
         // }
       // });

       const params =  {
        message: "Tâche validée avec succès",
        taskItem: { ...this.item },
        commentaire: {
          title: this.getTaskLabel(this.item.etape),
          content: this.item.commentaire
        }
      }
        if (this.item.resolu) {
          this.item.variables.resolu = this.item.resolu.value;
        }

        this.apiEngineService.submitTask(params).subscribe(
          (response: any) => {
            if (!response.hasError && !response.hasCustomError) {
              this.goToCorbeille();
            }
          },
          (error:any) => {
            console.error(error);
          }
        );
      }
    });
  }

  unlock(): void {
    Swal.fire({
      title: 'Confirmation',
      text: "Voulez-vous libérer cette tâche ?",
      icon: 'info',
      showCancelButton: true,
      confirmButtonText: 'Oui',
      cancelButtonText: 'Non',
      allowOutsideClick: false
    }).then((result) => {
      if (result.isConfirmed) {
        //const params = this.commonUtilities.RequestSw({
         // message: "Tâche libérée avec succès",
         // taskItem: { ...this.item }
       // });
        const params = {
          message: "Tâche libérée avec succès",
          taskItem: { ...this.item }
        }

        this.apiEngineService.unlockTask(params).subscribe(
          (response: any) => {
            if (!response.hasError && !response.hasCustomError) {
              this.goToCorbeille();
            }
          },
          (error:any) => {
            console.error(error);
          }
        );
      }
    });
  }

  save(): void {
    //const params = this.commonUtilities.RequestSw({
     // message: "Tâche sauvegardée avec succès",
     // taskItem: { ...this.item },
      //commentaire: {
        //title: this.getTaskLabel(this.item.etape),
        //content: this.item.commentaire
      //}
   // });
   const params = {
    message: "Tâche sauvegardée avec succès",
    taskItem: { ...this.item },
     commentaire: {
       title: this.getTaskLabel(this.item.etape),
    content: this.item.commentaire
     }
     }
    this.apiEngineService.saveTask(params).subscribe(
      (response: any) => {
        if (!response.hasError && !response.hasCustomError) {
          this.goToCorbeille("save");
        }
      },
      (error:any) => {
        console.error(error);
      }
    );
  }
}
