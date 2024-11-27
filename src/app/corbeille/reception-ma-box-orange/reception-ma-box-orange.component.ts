import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import Swal from 'sweetalert2';
import { SecurityService } from 'src/app/shared/services/security.service';
import { DtoServicesService } from 'src/app/shared/services/dto.service';
import { CommonUtilitiesService } from 'src/app/shared/services/common-utilities.service';
import { ApiEngineServices, ApiMFlowService } from 'src/app/shared/services/rest-api.service';
import { SpeRadiusInformationsComponent } from 'src/app/shared/modals/spe-radius-informations/spe-radius-informations.component';
import { SpeRadiusLogsComponent } from 'src/app/shared/modals/spe-radius-logs/spe-radius-logs.component';
import { SpeRadiusPasswordComponent } from 'src/app/shared/modals/spe-radius-password/spe-radius-password.component';
import { SpeDeconnexionComponent } from 'src/app/shared/modals/spe-deconnexion/spe-deconnexion.component';
import { SpeRegularisationComponent } from 'src/app/shared/modals/spe-regularisation/spe-regularisation.component';
import { SpeAccountingComponent } from 'src/app/shared/modals/spe-accounting/spe-accounting.component';
import { SpeMessagerieTestComponent } from 'src/app/shared/modals/spe-messagerie-test/spe-messagerie-test.component';
import { SpeMessageriePasswordComponent } from 'src/app/shared/modals/spe-messagerie-password/spe-messagerie-password.component';
import { Subject } from 'rxjs';
import { ToastrService } from 'ngx-toastr';
@Component({
  selector: 'app-reception-ma-box-orange',
  templateUrl: './reception-ma-box-orange.component.html',
  styleUrls: ['./reception-ma-box-orange.component.scss']
})
export class ReceptionMaBoxOrangeComponent implements OnInit{
 //
 isCreatingWorkcase: boolean = false;

  @Output() isSubmit= new EventEmitter<void>();
 documents: Document[] = [];
 $item: any = {};
 private detailsTaskSubject = new Subject<any>();
 
 constructor(
   private _router:Router,
   private _toastr:ToastrService,
   private commonUtilities: CommonUtilitiesService,
   private dto: DtoServicesService,
   private route: ActivatedRoute,
   private apiEngine:ApiEngineServices
 ) {
   /** Get task from history or corbeille services  */
   this.$item = history.state.data ? history.state.data.task : [];
   console.log('ITEM',this.$item)
   // Recevoir les données de l'événement 'details-task'
   // this.detailsTaskSubject.subscribe((data:any) => {
   //   this.$item = data.task;
   // });
 }
 
 // Récupérer le libellé de la tâche
 $getTaskLabel(step: string): string {
   return this.dto.GetLabelTask(step);
 }
 
 // Aller à la corbeille
 // $goToCorbeille(param?: string): void {
 //   this.detailsTaskSubject.next({ action: 'refresh-list-my-tasks', param });
 // }
 
 // Soumettre
 $submit($item: any): void {
   Swal.fire({
     title: 'Confirmation',
     text: 'Voulez-vous exécuter cette condition de service ?',
     icon: 'info',
     showCancelButton: true,
     confirmButtonText: 'Oui',
     cancelButtonText: 'Non',
     allowOutsideClick: false
   }).then((result) => {
     if (result.isConfirmed) {
       let params : any ={};
       //const params = new this.commonUtilities.RequestSw(0, 0, false, null, null, true, null, 'Tâche validée avec succès', true );
 
       if (!this.commonUtilities.isNullOrEmptyValue($item.resolu)) {
         $item.variables.resolu = $item.resolu.value;
       }
 
       params.taskItem = { ...$item };
       params.commentaire = new this.dto.Commentaire();
       params.commentaire.title = this.$getTaskLabel($item.etape);
       params.commentaire.content = $item.commentaire;
       
       this.isCreatingWorkcase = true;
       this.apiEngine.submitTask({
         'taskItem':params.taskItem, 
         'commentaire':params.commentaire}).subscribe(
         (response: any) => {
           if (!response.hasError && !response.hasCustomError) {
            this.isSubmit.emit();
             this._router.navigate([`mytasks`]);
           }
           this._toastr.success('Tâche validée avec succès !');
         },
         (error: any) => {
          this.isCreatingWorkcase = true;
           console.error('Erreur lors de la soumission', error);
         }
       );
     }
   });
 }
 
 // Libérer
 $unlock($item: any): void {
   Swal.fire({
     title: 'Confirmation',
     text: 'Voulez-vous libérer cette tâche ?',
     icon: 'info',
     showCancelButton: true,
     confirmButtonText: 'Oui',
     cancelButtonText: 'Non',
     allowOutsideClick: false
   }).then((result) => {
     if (result.isConfirmed) {
       let params : any ={};
       //const params = new this.commonUtilities.RequestSw(0,0,false,null,null,true,null,'Tâche libérée avec succès',true );
       params.taskItem = { ...$item };
       this.apiEngine.unlockTask({ request: params }).subscribe(
         (response: any) => {
           if (!response.hasError && !response.hasCustomError) {
             this._router.navigate([`mytasks`], {});
           }
           this._toastr.success('Tâche validée avec succès !');
         },
         (error: any) => {
           console.error('Erreur lors du déverrouillage', error);
         }
       );
     }
   });
 }
 
 // Sauvegarder
 $save($item: any): void {
   let params :any={};
 //const params = new this.commonUtilities.RequestSw( 0, 0,false,null,null,true,null,'Tâche sauvegardée avec succès',true);
 
   params.taskItem = { ...$item };
   params.commentaire = new this.dto.Commentaire();
   params.commentaire.title = this.$getTaskLabel($item.etape);
   params.commentaire.content = $item.commentaire;
 
   this.apiEngine.saveTask({ request: params }).subscribe(
     (response: any) => {
       if (!response.hasError && !response.hasCustomError) {
         this._router
         .navigateByUrl('/', { skipLocationChange: true })
         .then(() => {
           this._router.navigate([`mytasks`], {});
         });    }
         this._toastr.success('Tâche validée avec succès !');
 
     },
     (error: any) => {
       console.error('Erreur lors de la sauvegarde', error);
     }
   );
 }
 

 ngOnInit(): void {
   // const itemParam = this.route.snapshot.paramMap.get('item');
   // console.log('ITEM',itemParam)
   // if (itemParam) {
   //   this.$item = JSON.parse(itemParam);
   //   this.$item.variables.cndService = null;
   this.$item.listeResolu = this.commonUtilities.statutResolu();
   // }
 }
}
