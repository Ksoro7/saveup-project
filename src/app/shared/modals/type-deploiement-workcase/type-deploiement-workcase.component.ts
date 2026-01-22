import { Component } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { ToastrService } from 'ngx-toastr';
import { ApiEngineServices } from '../../services/rest-api.service';
import { RequestBase } from '../../app-models';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-type-deploiement-workcase',
  templateUrl: './type-deploiement-workcase.component.html',
  styleUrls: ['./type-deploiement-workcase.component.scss'],
})
export class TypeDeploiementWorkcaseComponent {
  isCreatingWorkcase = false;
  isLoadingTypes = false;

  // Liste dans BPM
  typeDeploiementList: string[] = ['Cluster', 'Transport', 'Immeuble'];
  selectedTypeDeploiement: string | null = null;

  constructor(
    public activeModal: NgbActiveModal,
    private _apiEngine: ApiEngineServices,
    private _toastr: ToastrService
  ) {}

  close(): void {
    this.activeModal.dismiss('cancel');
  }

  createWorkcase(): void {
    if (!this.selectedTypeDeploiement) {
      this._toastr.error('Veuillez sélectionner un type de déploiement.', 'Champ obligatoire');
      return;
    }

    Swal.fire({
      title: 'Confirmation',
      text: `Vous êtes sur le point de créer un nouveau dossier pour le type de déploiement "${this.selectedTypeDeploiement}". Continuer ?`,
      icon: 'info',
      showCancelButton: true,
      confirmButtonColor: '#f16e00',
      confirmButtonText: 'Créer le dossier',
      cancelButtonText: 'Annuler',
    }).then((choice) => {
      if (!choice.value) {
        return;
      }

      const base = new RequestBase(1, 8, false, 'NONE', 'DESC', false, '', '', true).object();
      base.taskItem = {};
      base.taskItem.variables = {
        typeDeploiement: this.selectedTypeDeploiement,
      };

      this.isCreatingWorkcase = true;
      this._apiEngine.createWorkcase(base).subscribe({
        next: (res: any) => {
          this.isCreatingWorkcase = false;
          if (res && !res.hasError && !res.hasCustomError) {
            // Extraction des IDs depuis la réponse
            const idDossier = res.item?.key ?? res.taskItem?.idDossier ?? '';
            const idTache = res.item?.valeur ?? res.taskItem?.idTache ?? '';
            
            // ===== LOGS POUR DEBUG =====
            console.log('========================================');
            console.log('✅ DOSSIER CRÉÉ AVEC SUCCÈS');
            console.log('========================================');
            console.log('📋 ID DOSSIER:', idDossier);
            console.log('📋 ID TÂCHE:', idTache);
            console.log('📦 RÉPONSE COMPLÈTE createWorkcase:', res);
            console.log('========================================\n');

            // Appel de getWorkcaseVariables pour voir les variables BPM
            if (idDossier) {
              console.log('🔍 APPEL getWorkcaseVariables...');
              const dataVariables = {
                taskItem: {
                  idDossier: idDossier,
                },
              };
              
              this._apiEngine.getWorkcaseVariables(dataVariables).subscribe({
                next: (resVars: any) => {
                  console.log('========================================');
                  console.log('📊 RÉSULTAT getWorkcaseVariables');
                  console.log('========================================');
                  if (resVars && !resVars.hasError && !resVars.hasCustomError) {
                    console.log('✅ Succès - Variables trouvées:', resVars.listItem?.length || 0);
                    console.log('📦 Structure complète:', resVars);
                    console.log('📋 LISTE DES VARIABLES (res.listItem):');
                    if (resVars.listItem && resVars.listItem.length > 0) {
                      resVars.listItem.forEach((variable: any, index: number) => {
                        console.log(`  ${index + 1}. ${variable.key} = ${variable.value || '(vide)'}`);
                      });
                    } else {
                      console.log('  ⚠️ Aucune variable retournée (listItem vide ou null)');
                    }
                  } else {
                    console.log('❌ Erreur:', resVars?.status?.message || 'Erreur inconnue');
                  }
                  console.log('========================================\n');
                },
                error: (errVars) => {
                  console.log('❌ ERREUR getWorkcaseVariables:', errVars);
                  console.log('========================================\n');
                },
              });

              // Appel de getWorkcase pour voir le workcase complet
              console.log('🔍 APPEL getWorkcase...');
              const dataWorkcase = {
                taskItem: {
                  idDossier: idDossier,
                },
              };
              
              this._apiEngine.getWorkcase(dataWorkcase).subscribe({
                next: (resWorkcase: any) => {
                  console.log('========================================');
                  console.log('📊 RÉSULTAT getWorkcase');
                  console.log('========================================');
                  if (resWorkcase && !resWorkcase.hasError && !resWorkcase.hasCustomError) {
                    console.log('✅ Succès - Workcase récupéré');
                    console.log('📦 Structure complète:', resWorkcase);
                    if (resWorkcase.taskItem?.variables) {
                      console.log('📋 VARIABLES DANS taskItem.variables:');
                      Object.keys(resWorkcase.taskItem.variables).forEach((key) => {
                        console.log(`  ${key} = ${resWorkcase.taskItem.variables[key] || '(vide)'}`);
                      });
                    } else {
                      console.log('  ⚠️ Pas de variables dans taskItem.variables');
                    }
                  } else {
                    console.log('❌ Erreur:', resWorkcase?.status?.message || 'Erreur inconnue');
                  }
                  console.log('========================================\n');
                },
                error: (errWorkcase) => {
                  console.log('❌ ERREUR getWorkcase:', errWorkcase);
                  console.log('========================================\n');
                },
              });
            }

            // Affichage du message de succès avec les IDs pour Postman
            Swal.fire({
              title: 'Dossier créé avec succès !',
              html: `
                <div style="text-align: left; padding: 10px;">
                  <div style="color:#e9573f; font-size:28px; font-weight:bold; letter-spacing: 2px; margin-bottom: 15px;">
                    ID DOSSIER: ${idDossier}
                  </div>
                  ${idTache ? `<div style="color:#666; font-size:18px; margin-bottom: 10px;">ID TÂCHE: ${idTache}</div>` : ''}
                  <div style="color:#666; font-size:14px; margin-top: 15px; padding-top: 15px; border-top: 1px solid #ddd;">
                    <strong>Pour tester dans Postman:</strong><br/>
                    - Ouvrez la console du navigateur (F12) pour voir les logs détaillés<br/>
                    - Utilisez ces IDs pour appeler les endpoints
                  </div>
                </div>
              `,
              icon: 'info',
              showCancelButton: false,
              confirmButtonColor: '#f16e00',
              confirmButtonText: 'OK',
            }).then(() => {
              this.activeModal.close({ idDossier, idTache });
            });
          } else {
            this._toastr.error(
              res?.status?.message ?? '',
              "Erreur de création du dossier workflow"
            );
          }
        },
        error: (err) => {
          this.isCreatingWorkcase = false;
          console.error('❌ ERREUR createWorkcase:', err);
          this._toastr.error('Problême de communication', 'Erreur');
        },
      });
    });
  }
}

