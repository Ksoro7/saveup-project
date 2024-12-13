import { Component, Inject, Input, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Observable, of } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { CommonUtilitiesService } from 'src/app/shared/services/common-utilities.service';
import { DtoServicesService } from 'src/app/shared/services/dto.service';
import { ApiEngineServices } from 'src/app/shared/services/rest-api.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
@Component({
  selector: 'app-frm-reassign-task',
  templateUrl: './frm-reassign-task.component.html',
  styleUrls: ['./frm-reassign-task.component.scss']
})
export class FrmReassignTaskComponent implements OnInit {
  isCreatingWorkcase: boolean = false;
  data :any;
  @Input() item:any;
  actor :any;
  nom: any;
  login: any;
  $listActor: any[] = [];
  filterActor: any[] = [];
  hidethis: boolean = false;
  isloginValid: boolean = false;
  @Input() variables : any;
  constructor(
    private commonUtilities: CommonUtilitiesService,
    private dto : DtoServicesService,
    private apiEngine : ApiEngineServices,
    public activeModal: NgbActiveModal,
    // public dialogRef: MatDialogRef<FrmReassignTaskComponent>,
    // @Inject(MAT_DIALOG_DATA) public data: any
  ) {
  
// this.item = this.data.item;
// this.variables = this.dto.VariablesCorbeille();
// this.loadActorByRole(this.item.variables.uniteBl);
  }
//receveid param parent
$capitalize(str: string): string {
  let actor = '';
  if (!this.commonUtilities.isNullOrEmptyValue(str)) {
    const subNames = str.split(' ');
    subNames.forEach((value) => {
      value = value.toLowerCase();
      actor += ` ${value.charAt(0).toUpperCase()}${value.slice(1)}`;
    });
  }
  return actor.trim();
}

  close(): void {
    this.activeModal.close();
  }

  // onReassign(item: any): void {
  //   if (!item || !item.loginTechnicien) {
  //     console.error('Erreur : Les données de l’intervenant sont incomplètes ou manquantes.');
  //     return;
  //   }
  //   // console.log('Réassignation en cours avec les données :', item);
  
  //   // Exemple de simulation d'une action réussie
  //   // alert(`Tâche réassignée à ${item.loginTechnicien}.`);
  // }
  


 // Fonction autocomplete
 autocomplete(value: string): void {
  this.hidethis = false;

  if (this.commonUtilities.isNullOrEmptyValue(value)) {
    this.hidethis = true;
    return;
  }

  const output: any[] = [];
  this.$listActor.forEach((actor) => {
    const af = actor.nom;
    if (af && af.toLowerCase().includes(value.toLowerCase())) {
      output.push(actor);
    } else {
      this.isloginValid = false;
    }
  });
  this.filterActor = output;
}

fillAutoTextbox(value: any): void {
  this.actor = value;
  this.item.loginTechnicien = value.login;
  this.hidethis = true;
  this.isloginValid = true;
}

// Charger les acteurs par rôle
loadActorByRole(_role: string): void {
  let params : any = {};
  //const params = this.commonUtilities.RequestSw(0, 0, false, null, null, false, null, null, true);
  params.role = _role;

  this.apiEngine.getListActorByRole({params }).subscribe({
    next: (response: any) => {
      if (!response.hasError && !response.hasCustomError) {
        this.$listActor = response.listActor.filter(
          (actor: any) => actor.login !== this.item.loginActeur
        );
      }
    },
    error: (error:any) => {
      console.error('Error loading actors:', error);
    }
  });
}

// Réassigner une tâche
reassign(item: any): void {
  let params : any = {};
  //const params = this.commonUtilities.RequestSw(0, 0, false, null, null, false, null, null, true);
  params.taskItem = { ...item };
  params.taskItem.loginActeur = item.loginTechnicien;
  this.isCreatingWorkcase = true;
  this.apiEngine.reassignTask({
    'taskItem': params.taskItem
  }).subscribe({
    next: (response: any) => {
      if (!response.hasError && !response.hasCustomError) {
        this.activeModal.close();
        //console.log('Réassignation en cours avec les données :', item);
        // this.dialogRef.close(true); // Pass true si succès
      }
      this.isCreatingWorkcase = true;
    },
    error: (error:any) => {
      console.error('Error reassigning task:', error);
    }
  });
}
ngOnInit() {
  this.variables = this.dto.VariablesCorbeille();
this.loadActorByRole(this.item.variables.unite);
}
}
