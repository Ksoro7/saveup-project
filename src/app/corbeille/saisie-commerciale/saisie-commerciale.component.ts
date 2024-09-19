import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { NgbDateStruct, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import * as FileSaver from 'file-saver';
import { ToastrService } from 'ngx-toastr';
import { DocumentW4 } from 'src/app/shared/app-models';
import { ViewNumeroComponent } from 'src/app/shared/modals/view-numero/view-numero.component';
import { ApiEngineServices } from 'src/app/shared/services/rest-api.service';
import Swal from 'sweetalert2';
import { ApiMFlowService } from '../../shared/services/rest-api.service';

@Component({
  selector: 'app-saisie-commerciale',
  templateUrl: './saisie-commerciale.component.html',
  styleUrls: ['./saisie-commerciale.component.scss'],
})
export class SaisieCommercialeComponent implements OnInit {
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
  loadState: boolean = false;
  isExtract: boolean = false;

  //
  statutPlageNumero: string = 'en attente';

  constructor(
    // private _corbeilleService: CorbeilleService,
    private _apiEngine: ApiEngineServices,
    private _modalService: NgbModal,
    private _apiMflow: ApiMFlowService,
    private _toastr: ToastrService,
    private _router: Router
  ) {
    /** Get task from history or corbeille services  */
    this.task = history.state.data ? history.state.data.task : [];

    /** Formulaire corbeille  */
    this.corbeilleForm = new FormGroup({
      condition: new FormControl('', Validators.required),
      commentaire: new FormControl('', Validators.required),
    });
  }

  ngOnInit(): void {
    if (history.state.data) {
      this.corbeilleForm.patchValue(this.task?.variables);
      this.getStateJobRangeSIM();
    }
  }

  /** submit form corbeille */
  submit(task: any) {
    if (this.corbeilleForm.invalid) {
      this.corbeilleFormValidators = true;
      return;
    }
    if(this.corbeilleForm.value.condition !== 'cancelWorkcase' && this.statutPlageNumero !== 'terminé'){
      Swal.fire({
        title: 'Traitement plage SIM non terminé !',
        text: 'Veuillez attendre la fin du traitement avant de poursuivre la prise en charge du dossier.',
        icon: 'warning',
        confirmButtonText: 'OK',
      });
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
        // if cancel workcase
        if (this.corbeilleForm.value.condition == 'cancelWorkcase') {
          const workcaseId = task.idDossier;
          const operationType = task.variables.typeCommande;

          task.variables = {};
          task.variables.typeCommande = 'annuler';
          this.removeAssignedNumber(workcaseId, operationType).then(() => {
            this.submitTask(task);
          });
        } else {
          this.submitTask(task);
        }
      }
    });
  }

  /** submit la tache */
  submitTask(task: any) {
    const params = {
      taskItem: {
        idTache: task.idTache,
        idDossier: task.idDossier,
        variables: task.variables,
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
            variables: {
              cndService: this.corbeilleForm.value.cndService,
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

  /** Document dropzone definition */
  addDocument(event : any) {
    this.documents = event;
  }

  /** Get state attribution par plage */
  getStateJobRangeSIM() {
    this.loadState = true;
    return new Promise((resolve, reject) => {
      const params = {
        data: {
          idDossier: this.task.idDossier,
        },
      };
      this._apiMflow.getStateJobRangeSIM(params).subscribe(
        (response) => {
          if (response && !response.hasError) {
            const percent = response.count || 0;
            this.statutPlageNumero =
              percent == 100
                ? 'terminé'
                : percent > 0
                ? 'en cours..'
                : 'en attente';
          } else {
            this._toastr.error(
              response.status ? response.status.message : '',
              "Erreur, veuillez contacter l'administrateur"
            );
          }
          this.loadState = false;
        },
        (error) => {
          this.loadState = false;
          this._toastr.error('Problême de communication', 'Erreur');
        }
      );
    });
  }

  /** remove assigned number */
  removeAssignedNumber(idDossier: string, typeOperation: string): Promise<any> {
    return new Promise((resolve, reject) => {
      const params = {
        user: '1',
        datas: [
          {
            idDossier: idDossier,
            typeOperation: typeOperation,
          },
        ],
      };
      this._apiMflow.removeAssignedNumber(params).subscribe(
        (response) => {
          if (response && !response.hasError) {
            resolve(800);
          } else {
            reject(null);
            this._toastr.error(
              response.status ? response.status.message : '',
              "Erreur, veuillez contacter l'administrateur"
            );
          }
        },
        (error) => {
          reject(null);
          this._toastr.error('Problême de communication', 'Erreur');
        }
      );
    });
  }
}
