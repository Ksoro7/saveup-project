import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { ToastrService } from 'ngx-toastr';
import { ApiEngineServices } from 'src/app/shared/services/rest-api.service';
import { CommonUtilitiesService } from 'src/app/shared/services/common-utilities.service';
import { DtoServicesService } from 'src/app/shared/services/dto.service';

type Actor = { login: string; nom?: string; roles?: string[] };

@Component({
  selector: 'app-bbf-choix-partenaire-travaux',
  templateUrl: './bbf-choix-partenaire-travaux.component.html',
  styleUrls: ['./bbf-choix-partenaire-travaux.component.scss'],
})
export class BbfChoixPartenaireTravauxComponent implements OnInit {
  // UI state
  isLoadingActors = false;
  isCreatingWorkcase = false;

  // Work item (task)
  $item: any = {};

  // Data
  partenaires: Actor[] = [];
  partenaireSelectionne: Actor | null = null;

  // Workflow constants (from Modelisation.w4m)
  readonly PARTENAIRE_ROLE = 'Role_WF_Reseau_Partenaire';

  /** emitted to parent shell if needed */
  @Output() isSubmit = new EventEmitter<void>();

  constructor(
    private _router: Router,
    private _toastr: ToastrService,
    private apiEngine: ApiEngineServices,
    private commonUtilities: CommonUtilitiesService,
    private dto: DtoServicesService
  ) {
    // The shell (`CorbeilleComponent`) routes here with history.state.data.task
    const dataFromRoute = history.state.data;
    this.$item = dataFromRoute ? dataFromRoute.task : {};
    this.$item.variables = this.$item.variables || {};
  }

  ngOnInit(): void {
    // Ensure mandatory vars exist (mapped in W4):
    // - typeDeploiement (read/write)
    // - controleIsGood, negociationIsGood (read-only in UI, coming from proc vars)
    this.$item.variables.typeDeploiement = this.$item.variables.typeDeploiement ?? '';
    this.$item.variables.controleIsGood = this.$item.variables.controleIsGood ?? '';
    this.$item.variables.negociationIsGood = this.$item.variables.negociationIsGood ?? '';

    // Load available partner actors so user can pick who will receive next steps
    this.loadPartenaires();
  }

  $getTaskLabel(step: string): string {
    return this.dto.GetLabelTask(step);
  }

  loadPartenaires(): void {
    this.isLoadingActors = true;
    const params: any = { role: this.PARTENAIRE_ROLE };

    // même schéma que les écrans de réassignation : charge les acteurs par rôle via { request: params }
    this.apiEngine.getListActorByRole({ request: params }).subscribe({
      next: (res: any) => {
        this.isLoadingActors = false;
        if (res && !res.hasError && !res.hasCustomError) {
          this.partenaires = (res.listActor || []).filter(
            (a: any) => a && a.login && a.login !== this.$item.loginActeur
          );
        } else {
          this._toastr.error(
            res?.status?.message ?? '',
            'Erreur de chargement des partenaires'
          );
        }
      },
      error: () => {
        this.isLoadingActors = false;
        this._toastr.error('Problême de communication', 'Erreur');
      },
    });
  }

  onChangeTypeDeploiement(): void {
    // Quand le type de déploiement change, on réinitialise le partenaire sélectionné
    this.partenaireSelectionne = null;
    this.$item.variables.rolePartenaire = '';
  }

  onChangePartenaire(): void {
    // `rolePartenaire` is a WF_RESEAU process variable (string). It is used later by dynamic assignment.
    // We store the selected partner login to target a specific actor.
    this.$item.variables.rolePartenaire = this.partenaireSelectionne?.login ?? '';
  }


  $save($item: any): void {
    const params: any = {};
    params.taskItem = { ...$item };
    params.commentaire = new this.dto.Commentaire();
    params.commentaire.title = this.$getTaskLabel($item.etape);
    params.commentaire.content = $item.commentaire;

    this.isCreatingWorkcase = true;
    this.apiEngine.saveTask({ request: params }).subscribe({
      next: (response: any) => {
        this.isCreatingWorkcase = false;
        if (!response?.hasError && !response?.hasCustomError) {
          this._toastr.success('Tâche sauvegardée avec succès !');
          this._router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
            this._router.navigate([`mytasks`], {});
          });
        } else {
          this._toastr.error(
            response?.status?.message ?? '',
            "Erreur, veuillez contacter l'administrateur"
          );
        }
      },
      error: () => {
        this.isCreatingWorkcase = false;
        this._toastr.error('Problême de communication', 'Erreur');
      },
    });
  }

  $submit($item: any): void {
    // Basic validation for this step
    if (this.commonUtilities.isNullOrEmptyValue($item.variables?.rolePartenaire)) {
      this._toastr.error('Veuillez sélectionner un partenaire.', 'Champ obligatoire');
      return;
    }

    Swal.fire({
      title: 'Confirmation',
      text: 'Voulez-vous valider cette étape (Choix du partenaire travaux) ?',
      icon: 'info',
      showCancelButton: true,
      confirmButtonText: 'Oui',
      cancelButtonText: 'Non',
      allowOutsideClick: false,
    }).then((result) => {
      if (result.isConfirmed) {
        const commentaire = new this.dto.Commentaire();
        commentaire.title = this.$getTaskLabel($item.etape);
        commentaire.content = $item.commentaire;

        this.isCreatingWorkcase = true;
        this.apiEngine
          .submitTask({
            taskItem: { ...$item },
            commentaire,
          })
          .subscribe({
            next: (response: any) => {
              this.isCreatingWorkcase = false;
              if (!response?.hasError && !response?.hasCustomError) {
                this.isSubmit.emit();
                this._toastr.success('Tâche validée avec succès !');
                this._router.navigate([`mytasks`]);
              } else {
                this._toastr.error(
                  response?.status?.message ?? '',
                  "Erreur, veuillez contacter l'administrateur"
                );
              }
            },
            error: () => {
              this.isCreatingWorkcase = false;
              this._toastr.error('Problême de communication', 'Erreur');
            },
          });
      }
    });
  }

  $unlock($item: any): void {
    Swal.fire({
      title: 'Confirmation',
      text: 'Voulez-vous libérer cette tâche ?',
      icon: 'info',
      showCancelButton: true,
      confirmButtonText: 'Oui',
      cancelButtonText: 'Non',
      allowOutsideClick: false,
    }).then((result) => {
      if (result.isConfirmed) {
        const params: any = {};
        params.taskItem = { ...$item };
        this.isCreatingWorkcase = true;
        this.apiEngine.unlockTask({ request: params }).subscribe({
          next: (response: any) => {
            this.isCreatingWorkcase = false;
            if (!response?.hasError && !response?.hasCustomError) {
              this._toastr.success('Tâche libérée avec succès !');
              this._router.navigate([`mytasks`], {});
            } else {
              this._toastr.error(
                response?.status?.message ?? '',
                "Erreur, veuillez contacter l'administrateur"
              );
            }
          },
          error: () => {
            this.isCreatingWorkcase = false;
            this._toastr.error('Problême de communication', 'Erreur');
          },
        });
      }
    });
  }
}
