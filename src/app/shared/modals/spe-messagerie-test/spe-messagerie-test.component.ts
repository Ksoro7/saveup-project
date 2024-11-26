
import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonUtilitiesService } from '../../services/common-utilities.service';
import { SecurityService } from '../../services/security.service';
import { NgbModal, NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import Swal from 'sweetalert2';
@Component({
  selector: 'app-spe-messagerie-test',
  templateUrl: './spe-messagerie-test.component.html',
  styleUrls: ['./spe-messagerie-test.component.scss']
})
export class SpeMessagerieTestComponent {
  @Input() $item: any;
  @Output() onCancel = new EventEmitter<void>();
  @Output() onSubmit = new EventEmitter<void>();

  constructor(
    private commonUtilities: CommonUtilitiesService,
    private security: SecurityService,
    public activeModal: NgbActiveModal
  ) {}

  ngOnInit(): void {
    // Initialisation si nécessaire
  }

  // Méthode pour fermer le modal
  cancel(): void {
    this.activeModal.dismiss('canceled');
    this.onCancel.emit();
  }

  // Listener pour annulation par inactivité
  onIdleTimeoutCancel(): void {
    this.activeModal.dismiss('canceled');
  }

  // Méthode pour la soumission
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
        let params : any = {}
        params = this.commonUtilities.RequestSw(0, 0, false, '', '', false, '', '', true);
        params.taskItem = {};
        params.taskItem.variables = {};
        // this.onSubmit.emit();
      }
    });
  }

}
