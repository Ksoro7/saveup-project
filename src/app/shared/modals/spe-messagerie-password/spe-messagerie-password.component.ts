import { Component, Input, OnInit, OnDestroy } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Subscription } from 'rxjs';
import Swal from 'sweetalert2';
import { CommonUtilitiesService } from '../../services/common-utilities.service';
@Component({
  selector: 'app-spe-messagerie-password',
  templateUrl: './spe-messagerie-password.component.html',
  styleUrls: ['./spe-messagerie-password.component.scss']
})
export class SpeMessageriePasswordComponent implements  OnDestroy {
  @Input() $item: any;  
  private cancelSubscription!: Subscription;

  constructor(
    public activeModal: NgbActiveModal,
    private commonUtilities: CommonUtilitiesService
  ) {}

  //ngOnInit(): void {
    // Écouter l'événement d'annulation
   // this.cancelSubscription = this.modalService.cancelModalEvent.subscribe(() => {
     //// this.cancel();
   // });
  //}

  ngOnDestroy(): void {
    // Désabonnement pour éviter les fuites de mémoire
    if (this.cancelSubscription) {
      this.cancelSubscription.unsubscribe();
    }
  }

  // Fermer la modal
  cancel(): void {
    this.activeModal.dismiss('canceled');
  }

  // Soumission
  submit($item: any): void {
    Swal.fire({
      title: 'Confirmation',
      text: 'Vous êtes sur le point de créer ce dossier !',
      icon: 'info',
      showCancelButton: true,
      confirmButtonText: 'Oui',
      cancelButtonText: 'Non',
      allowOutsideClick: false
    }).then((result) => {
      if (result.isConfirmed) {
        let params : any = {};
        //const params = new this.commonUtilities.RequestSw(0, 0, false, null, null, false, null, null, true);
        params.taskItem = {};
        params.taskItem.variables = {};
      }
    });
  }

}
