
import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { CommonUtilitiesService } from '../../services/common-utilities.service';
import Swal from 'sweetalert2';
import { ApiMFlowService } from '../../services/rest-api.service';
@Component({
  selector: 'app-spe-radius-password',
  templateUrl: './spe-radius-password.component.html',
  styleUrls: ['./spe-radius-password.component.scss']
})
export class SpeRadiusPasswordComponent {


  $item: any;

  constructor(
    private dialogRef: MatDialogRef<SpeRadiusPasswordComponent>,
    private commonUtilities: CommonUtilitiesService,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private apiMflow:ApiMFlowService
  ) {
    this.$item = data;
  }

  // Fermer le modal
  cancel(): void {
    this.dialogRef.close();
  }

  // Soumission du formulaire
  submit($item:any): void {
    Swal.fire({
      title: 'Confirmation',
      text: `Changement du mot de passe radius du client ${this.$item.variables.loginClient}`,
      icon: 'info',
      showCancelButton: true,
      confirmButtonText: 'Oui',
      cancelButtonText: 'Non',
      allowOutsideClick: false
    }).then((result) => {
      if (result.isConfirmed) {
        const params: any = {
          data: {
            userName: this.$item.variables.loginClient,
            newPassword: this.$item.newPassword,
            typeAccount: 'POSTPAID'
          }
        };

        this.apiMflow.reguralisation({ request: params }).subscribe(
          (response: any) => {
            if (!response.hasError && response.status.code === '800') {
              Swal.fire({
                title: 'Information',
                text: `Le mot de passe du client ${this.$item.variables.loginClient} a été modifié.`,
                icon: 'info',
                showCancelButton: false,
                confirmButtonText: 'OK',
                allowOutsideClick: false
              }).then(() => {
                this.dialogRef.close(this.$item.newPassword);
              });
            } else {
              Swal.fire({
                title: 'Information',
                text: 'Echec modification du mot de passe!',
                icon: 'warning',
                showCancelButton: false,
                confirmButtonText: 'OK',
                allowOutsideClick: false
              });
            }
          },
          (error:any) => {
            console.error('Erreur lors de la régularisation:', error);
          }
        );
      }
    });
  }

}
