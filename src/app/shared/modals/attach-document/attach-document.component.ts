import { Component, Input, OnInit } from '@angular/core';
import Swal from 'sweetalert2';
import { ApiEngineServices } from '../../services/rest-api.service';
import { Utilities } from 'src/app/shared/services/utilities.service';
import { ToastrService } from 'ngx-toastr';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-attach-document',
  templateUrl: './attach-document.component.html',
  styleUrls: ['./attach-document.component.scss']
})
export class AttachDocumentComponent implements OnInit {

  @Input() idDossier: any = null;

  documents: any[] = [];
  isLoadingAttachFile: boolean = false;

  constructor(
    public _apiEngine: ApiEngineServices,
    private _toastr: ToastrService,
    public _activeModal: NgbActiveModal,
    private _util: Utilities
  ) { }

  ngOnInit(): void {
  }

  /** creation dossier */
  attachFile(): void {
    Swal.fire({
      title: 'Confirmation',
      text: `Joindre ce(s) document(s) au dossier ?`,
      icon: 'info',
      showCancelButton: true,
      confirmButtonColor: '#f16e00',
      confirmButtonText: 'Oui',
      cancelButtonText: 'Annuler',
    }).then((choice : any) => {
      if (choice.value) {

        let data = {
          taskItem: { idDossier: this.idDossier },
          documents: this.documents
        };

        // call service
        this.isLoadingAttachFile = true;
        this._apiEngine.attachFile(data).subscribe(
          (res) => {
            this.isLoadingAttachFile = false;
            if (res && !res.hasError && !res.hasCustomError) {
              this._toastr.success('Document(s) joint(s) avec succès');
              this._activeModal.close("done");
            } else {
              this._toastr.error(
                (res.status) ? res.status.message : "",
                "Erreur, veuillez contacter l'administrateur"
              );
            }
          },
          (err) => {
            this.isLoadingAttachFile = false;
            this._toastr.error('Problême de communication', 'Erreur');
          }
        );
      } else if (choice.dismiss === Swal.DismissReason.cancel) {
        // nothing
      }
    });
  }

  /** Document dropzone definition */
  addDocument(event : any) {
    this.documents = event;
  }

}
