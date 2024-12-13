import { Component, Input, OnInit } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { CommonUtilitiesService } from 'src/app/shared/services/common-utilities.service';
import { DtoServicesService } from 'src/app/shared/services/dto.service';
import { ApiEngineServices } from 'src/app/shared/services/rest-api.service';

@Component({
  selector: 'app-frm-reassign-task-bl',
  templateUrl: './frm-reassign-task-bl.component.html',
  styleUrls: ['./frm-reassign-task-bl.component.scss']
})
export class FrmReassignTaskBlComponent implements OnInit {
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

  this.apiEngine.getListActorByRole({ request: params }).subscribe({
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
this.isCreatingWorkcase=true;
  this.apiEngine.reassignTask({params }).subscribe({
    next: (response: any) => {
      if (!response.hasError && !response.hasCustomError) {
        this.activeModal.close();
        // this.dialogRef.close(true); // Pass true si succès
      }
      this.isCreatingWorkcase=true;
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
