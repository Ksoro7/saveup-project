
import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { CommonUtilitiesService } from '../../services/common-utilities.service';
import Swal from 'sweetalert2';
import { ApiMFlowService } from '../../services/rest-api.service';
@Component({
  selector: 'app-spe-regularisation',
  templateUrl: './spe-regularisation.component.html',
  styleUrls: ['./spe-regularisation.component.scss']
})
export class SpeRegularisationComponent {
  $item: any;

  constructor(
    private dialogRef: MatDialogRef<SpeRegularisationComponent>,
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

  // Soumission du formulaire de régularisation
  submit($item:any): void {
    Swal.fire({
      title: 'Confirmation',
      text: `Vous êtes sur le point de régulariser le compte du client ${this.$item.variables.loginClient}`,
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
            typeAccount: 'POSTPAID'
          }
        };

        this.apiMflow.reguralisation({ request: params }).subscribe(
          (response: any) => {
            if (!response.hasError && response.status.code === '800') {
              Swal.fire({
                title: 'Information',
                text: `Le compte du client ${this.$item.variables.loginClient} a été régularisé.`,
                icon: 'info',
                showCancelButton: false,
                confirmButtonText: 'OK',
                allowOutsideClick: false
              }).then(() => {
                this.dialogRef.close();
              });
            } else {
              Swal.fire({
                title: 'Information',
                text: 'Échec de la régularisation du compte!',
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
