import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { NgbDateStruct } from '@ng-bootstrap/ng-bootstrap';
import { ToastrService } from 'ngx-toastr';
import { DocumentW4 } from 'src/app/shared/app-models';
import { ApiEngineServices } from 'src/app/shared/services/rest-api.service';
import { Utilities } from 'src/app/shared/services/utilities.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-conduite-activite-production-inachevee',
  templateUrl: './conduite-activite-production-inachevee.component.html',
  styleUrls: ['./conduite-activite-production-inachevee.component.scss']
})
export class ConduiteActiviteProductionInacheveeComponent implements OnInit {
  //
  task: any = new Object();
  documents: DocumentW4[] = [];
  corbeilleForm: any;
  corbeilleFormValidators = false;
  modalRef: any;

  // date variable
  dateNow: Date = new Date();
  dateMax: NgbDateStruct = {
    year: this.dateNow.getFullYear(),
    month: this.dateNow.getMonth() + 1,
    day: this.dateNow.getDate(),
  };

  // loader variable
  isLoading: boolean = false;
  isSubmit: boolean = false;
  isSaving: boolean = false;
  isUnlock: boolean = false;

  constructor(
    // private _corbeilleService: CorbeilleService,
    private _apiEngine: ApiEngineServices,
    private _toastr: ToastrService,
    private _util: Utilities,
    private _router: Router
  ) {
    /** Get task from history or corbeille services  */
    this.task = history.state.data ? history.state.data.task : [];

    /** Formulaire corbeille  */
    this.corbeilleForm = new FormGroup({
      // cndService: new FormControl('', Validators.required),
      commentaire: new FormControl('', Validators.required)
    });
  }

  ngOnInit(): void {
    if(history.state.data){
      this.corbeilleForm.patchValue(this.task?.variables);
    }
  }

  /** submit la tache */
  submitTask(task: any) {
    if (this.corbeilleForm.invalid) {
      this.corbeilleFormValidators = true;
      return;
    }
    Swal.fire({
      title: 'Confirmation',
      text: 'Voulez-vous soumettre cette tâche ?',
      icon: 'info',
      showCancelButton: true,
      confirmButtonColor: '#f16e00',
      confirmButtonText: 'Oui',
      cancelButtonText: 'Non',
    }).then((choice) => {
      if (choice.value) {
        const params = {
          taskItem: {
            idTache: task.idTache,
            idDossier: task.idDossier,
            variables: {}
          },
          commentaire: {
            title: task.etape,
            content: this.corbeilleForm.value.commentaire,
          },
          documents: this.documents,
        };
        // call service
        this.isSubmit = true;
        this._apiEngine.submitTask(params).subscribe(
          (response) => {
            this.isSubmit = false;
            if (response && !response.hasError) {
              //
              this._router
                .navigateByUrl('/', { skipLocationChange: true })
                .then(() => {
                  this._router.navigate([`mytasks`], {});
                });

              this._toastr.success('Tâche validée avec succès !');
            } else {
              this._toastr.error(
                response.status ? response.status.message : '',
                "Erreur, veuillez contacter l'administrateur"
              );
            }
          },
          (erreur) => {
            this.isSubmit = false;
            this._toastr.error('Problême de communication', 'Erreur');
          }
        );
      }
    });
  }

  /** savegarder la tache */
  saveTask(task: any) {
    Swal.fire({
      title: 'Confirmation',
      text: 'Voulez-vous sauvegardée la tâche ?',
      icon: 'info',
      showCancelButton: true,
      confirmButtonColor: '#f16e00',
      confirmButtonText: 'Oui',
      cancelButtonText: 'Non',
    }).then((choice) => {
      if (choice.value) {
        const params = {
          taskItem: {
            idTache: task.idTache,
            idDossier: task.idDossier,
            variables: {}
          },
          commentaire: {
            title: task.etape,
            content: this.corbeilleForm.value.commentaire,
          },
          documents: this.documents
        };
        // call service
        this.isSaving = true;
        this._apiEngine.saveTask(params).subscribe(
          (response) => {
            this.isSaving = false;
            if (response && !response.hasError) {
              //
              this._router
                .navigateByUrl('/', { skipLocationChange: true })
                .then(() => {
                  this._router.navigate([`mytasks`], {});
                });
              this._toastr.success('Tâche sauvegardée avec succès !');
            } else {
              this._toastr.error(
                response.status ? response.status.message : '',
                "Erreur, veuillez contacter l'administrateur"
              );
            }
          },
          (erreur) => {
            this.isSaving = false;
            this._toastr.error('Problême de communication', 'Erreur');
          }
        );
      }
    });
  }

  /** liberer la tâche */
  unlockTask(task : any) {
    Swal.fire({
      title: 'Confirmation',
      text: 'Voulez-vous libérer cette tâche ?',
      icon: 'info',
      showCancelButton: true,
      confirmButtonColor: '#f16e00',
      confirmButtonText: 'Oui',
      cancelButtonText: 'Non',
    }).then((choice) => {
      if (choice.value) {
        // build datat
        const params = {
          taskItem: { idTache: task.idTache },
        };
        // call service
        this.isUnlock = true;
        this._apiEngine.unlockTask(params).subscribe(
          (response) => {
            this.isUnlock = false;
            if (response && !response.hasError) {
              this._router
                .navigateByUrl('/', { skipLocationChange: true })
                .then(() => {
                  this._router.navigate([`mytasks`], {});
                });
            } else {
              this._toastr.error(
                response.status.message,
                "Erreur, veuillez contacter l'administrateur"
              );
            }
          },
          (erreur) => {
            this.isUnlock = false;
            this._toastr.error('Problême de communication', 'Erreur');
          }
        );
      }
    });
  }
}