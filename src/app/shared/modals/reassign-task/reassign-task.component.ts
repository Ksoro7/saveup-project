
import { Component, Inject, Input, OnInit, EventEmitter, Output } from '@angular/core';
import { CommonUtilitiesService } from '../../services/common-utilities.service';
import { DtoServicesService } from '../../services/dto.service';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { ApiEngineServices } from '../../services/rest-api.service';
import { Actor } from '../../app-models';
@Component({
  selector: 'app-reassign-task',
  templateUrl: './reassign-task.component.html',
  styleUrls: ['./reassign-task.component.scss']
})
export class ReassignTaskComponent  implements OnInit{
  $item:any
  @Input() item: any;
  variables: any;
  actor: Actor | null = null;
  filterActor: Actor[] = [];
  $listActor: Actor[] = [];
  hidethis = true;
  isLoginValid = false;

  constructor(
    private commonUtilities: CommonUtilitiesService,
    private dto: DtoServicesService,
    private dialogRef: MatDialogRef<ReassignTaskComponent>,
    private apiEngineService:ApiEngineServices,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    this.item = data.item;
    this.variables = this.dto.VariablesCorbeille();
  }

  ngOnInit(): void {
    this.loadActorByRole(this.item.variables.unite);
  }

  capitalize(str: string): string {
    let actor = "";
    if (this.commonUtilities.isNullOrEmptyValue(str)) return actor;

    str.split(" ").forEach(subName => {
      actor += " " + subName.toLowerCase().charAt(0).toUpperCase() + subName.slice(1);
    });

    return actor.trim();
  }

  cancel(): void {
    this.dialogRef.close();
  }

  autocomplete(value: string): void {
    this.hidethis = !value;
    this.filterActor = this.$listActor.filter(actor =>
      actor.nom?.toLowerCase().includes(value.toLowerCase())
    );
    this.isLoginValid = this.filterActor.length > 0;
  }

  fillAutoTextbox(value: Actor): void {
    this.actor = value;
    this.item.loginTechnicien = value.login;
    this.hidethis = true;
    this.isLoginValid = true;
  }

  loadActorByRole(role: string): void {
    const params = this.commonUtilities.RequestSw(0, 0, true);
    
    this.apiEngineService.getListActorByRole(params).subscribe({
      next: (response: any) => {
        if (!response.hasError && !response.hasCustomError) {
          this.$listActor = response.listActor.filter((x: any) => x.login !== this.item.loginActeur);
        }
      },
      error: () => {
      }
    });
  }

  reassign($item:any): void {
    const params = this.commonUtilities.RequestSw(0, 0, this.item.loginTechnicien, this.item);

    this.apiEngineService.reassignTask(params).subscribe({
      next: (response: any) => {
        if (!response.hasError && !response.hasCustomError) {
          this.dialogRef.close();
        }
      },
      error: () => {
        // Handle errors as needed
      }
    });
  }

}
