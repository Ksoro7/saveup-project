import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { NgbDateStruct, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import * as FileSaver from 'file-saver';
import { ToastrService } from 'ngx-toastr';
import { DocumentW4 } from 'src/app/shared/app-models';
import {
  ApiEngineServices,
  ApiMFlowService,
} from 'src/app/shared/services/rest-api.service';
import { Utilities } from 'src/app/shared/services/utilities.service';
import Swal from 'sweetalert2';
import { ViewNumeroComponent } from '../../shared/modals/view-numero/view-numero.component';

@Component({
  selector: 'app-check-prerequis-validation',
  templateUrl: './check-prerequis-validation.component.html',
  styleUrls: ['./check-prerequis-validation.component.scss'],
})
export class CheckPrerequisValidationComponent implements OnInit {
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
  isExtract: boolean = false;

  constructor(
    // private _corbeilleService: CorbeilleService,
    private _apiEngine: ApiEngineServices,
    private _modalService: NgbModal,
    private _apiMflow: ApiMFlowService,
    private _toastr: ToastrService,
    private _util: Utilities,
    private _router: Router
  ) {
    /** Get task from history or corbeille services  */
    this.task = history.state.data ? history.state.data.task : [];

    /** Formulaire corbeille  */
    this.corbeilleForm = new FormGroup({
      cndService: new FormControl('', Validators.required),
      commentaire: new FormControl('', Validators.required),
      compteClientBSCS: new FormControl('', [
        this._util.conditionalValidator({
          predicate: () =>
            this.corbeilleForm.get('cndService').value == 'validation-ok',
          validator: Validators.required,
        }),
      ]),
      codeVerrouBSCS: new FormControl('', [
        this._util.conditionalValidator({
          predicate: () =>
            this.corbeilleForm.get('cndService').value == 'validation-ok',
          validator: Validators.required,
        }),
      ]),
    });
  }

  ngOnInit(): void {
    this.corbeilleForm.get('cndService').valueChanges.subscribe((value : any) => {
      this.corbeilleForm.get('compteClientBSCS').updateValueAndValidity();
      this.corbeilleForm.get('codeVerrouBSCS').updateValueAndValidity();
    });
    if (history.state.data) {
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
            variables: {
              cndService: this.corbeilleForm.value.cndService,
              compteClientBSCS: this.corbeilleForm.value.compteClientBSCS,
              codeVerrouBSCS: this.corbeilleForm.value.codeVerrouBSCS,
            },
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

  /** sauvegarder la tache */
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
            variables: {
              cndService: this.corbeilleForm.value.cndService,
              compteClientBSCS: this.corbeilleForm.value.compteClientBSCS,
              codeVerrouBSCS: this.corbeilleForm.value.codeVerrouBSCS,
            },
          },
          commentaire: {
            title: task.etape,
            content: this.corbeilleForm.value.commentaire,
          },
          documents: this.documents,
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

  /** voir la liste des numéro */
  viewNumero(): void {
    const modalRef = this._modalService.open(ViewNumeroComponent, {
      centered: true,
      backdrop: 'static',
      size: 'lg',
      windowClass: 'ping-box',
      scrollable: false,
    });
    modalRef.componentInstance.idDossier = this.task.idDossier;
    modalRef.componentInstance.typeCommande = this.task?.variables?.typeCommande;
    modalRef.result.then(
      (result) => {},
      (dismiss) => {}
    );
  }

  /** download la liste des numéro */
  downloadNumero(): void {
    this.isExtract = true;
    const params = {
      user: '1',
      data: {
          idDossier: this.task?.idDossier,
          typeOperation: this.task?.variables?.typeCommande
        }
    };
    this._apiMflow.extractNumeroMobile(params).subscribe(
      (response) => {
        if (response?.type === 'application/json') {
          Swal.fire({
            title: '',
            text: 'aucune données trouvées sur cette période !',
            icon: 'info',
            confirmButtonText: 'Fermer',
            confirmButtonColor: '#f16e00',
          });
        } else {
          FileSaver.saveAs(
            response,
            `liste_numero_${this.task?.idDossier}.xlsx`
          );
        }
        this.isExtract = false;
      },
      (error) => {
        this._toastr.error('Problême de communication', 'Erreur');
      }
    );
  }
}
