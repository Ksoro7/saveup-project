
import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { CommonUtilitiesService } from '../../services/common-utilities.service';
import { DtoServicesService } from '../../services/dto.service';
import { ApiEngineServices } from '../../services/rest-api.service';
@Component({
  selector: 'app-reassign-task-bl',
  templateUrl: './reassign-task-bl.component.html',
  styleUrls: ['./reassign-task-bl.component.scss']
})
export class ReassignTaskBlComponent implements OnInit {
  public item: any;
  public variables: any;
  public $listActor: any[] = [];

  constructor(
    private commonUtilities: CommonUtilitiesService,
    private dto: DtoServicesService,
    private apiEngineService :ApiEngineServices,
    private dialogRef: MatDialogRef<ReassignTaskBlComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    this.item = data.item;
    this.variables = this.dto.VariablesCorbeille();
  }

  ngOnInit(): void {
    this.loadActorByRole(this.item.variables.uniteBl);
  }

  public cancel(): void {
    this.dialogRef.close();
  }

  public $capitalize(str: string): string {
    let actor = '';
    if (!this.commonUtilities.isNullOrEmptyValue(str)) {
      const subNames = str.split(' ');
      subNames.forEach(value => {
        value = value.toLowerCase();
        actor += ' ' + value.charAt(0).toUpperCase() + value.slice(1);
      });
    }
    return actor;
  }

  private loadActorByRole(role: string): void {
    let params :any={};
    //const params = new this.commonUtilities.RequestSw(  0, 0, false, null, null, false, null, null, true );
    params.role = role;

    this.apiEngineService.getListActorByRole({ request: params }).subscribe(
      (response: any) => {
        if (!response.hasError && !response.hasCustomError) {
          this.$listActor = response.listActor
            .filter((x: any) => x.login !== this.item.loginActeur);
        }
      },
      (error: any) => {
        console.error('Erreur lors du chargement des acteurs par rôle', error);
      }
    );
  }

  public reassign(item: any): void {
    let params : any = {};
    //const params = new this.commonUtilities.RequestSw(  0, 0, false, null, null, false, null, null, true);
    params.taskItem = { ...item };
    params.taskItem.loginActeur = item.loginTechnicien;

    this.apiEngineService.reassignTask({ request: params }).subscribe(
      (response: any) => {
        if (!response.hasError && !response.hasCustomError) {
          this.dialogRef.close();
        }
      },
      (error: any) => {
        console.error('Erreur lors de la réaffectation de la tâche', error);
      }
    );
  }
}
