import { Component, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import Swal  from 'sweetalert2';
import { SpeDeconnexionComponent } from '../spe-deconnexion/spe-deconnexion.component';
import { SpeHeureNegativeComponent } from '../spe-heure-negative/spe-heure-negative.component';
import { SpeRegularisationComponent } from '../spe-regularisation/spe-regularisation.component';
import { CommonModule } from '@angular/common';

interface TaskItem {
}

@Component({
  selector: 'app-spe-radius-informations',
  templateUrl: './spe-radius-informations.component.html',
  styleUrls: ['./spe-radius-informations.component.scss']
})
export class SpeRadiusInformationsComponent {
  public advancedTableReply: any;
  $item: any;
  dlg: any;
  modalRef: any;
  // Tables pour Radius Check, Reply et Group
  $advancedTableCheck = this.initAdvancedTable('Login', 'Attribut', 'Valeur');
  $advancedTableReply = this.initAdvancedTable('Groupe', 'Attribut', 'Valeur');
  $advancedTableGroupe = this.initAdvancedTable('Groupe', 'Attribut');

  constructor(
    private dialogRef: MatDialogRef<SpeRadiusInformationsComponent>,
    private modalService: NgbModal,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    this.$item = data;
  }

  // Initialisation de la structure des tables
  initAdvancedTable(col1Name: string, col2Name: string, col3Name?: string) {
    return {
      title: '',
      item: {} as TaskItem,
      addItem: false,
      delete: false,
      search: true,
      unlock: false,
      modify: false,
      showDetails: false,
      action: col3Name ? true : false,
      detailsWorkcase: false,
      checkedItem: false,
      selectItem: false,
      takeAll: true,
      itemsPerPage: 10,
      startIndex: 1,
      lastIndex: 10,
      count: 0,
      number: true,
      info: null,
      error: null,
      dataSource: [],
      data: [],
      columns: [
        { value: 'identite', isCriteria: true, valueShow: col1Name, showThisField: true, type: 'text', isHref: false },
        { value: 'login', isCriteria: true, valueShow: col2Name, showThisField: true, type: 'text', isHref: false },
        ...(col3Name ? [{ value: 'numAdsl', isCriteria: true, valueShow: col3Name, showThisField: true, type: 'text', isHref: false }] : [])
      ],
      loadItems: () => {
        let params : any ={};
        //const params = { commonUtilities.RequestSw(0, 0, false, null, null, false, null, null, true); }; 
      }
    };
  }

  // Fermer le modal
  cancel(): void {
    this.dialogRef.close();
  }

  // Actions de modal pour speDeconnexion, speHeureNegative et speRegularisation
  speDeconnexion(): void {
    this.modalRef = this.modalService.open(SpeDeconnexionComponent,
      {
        centered: true,
        backdrop: 'static',
        size: 'xl',
        windowClass: 'ping-box'
      });
    //this.dlg = SpeDeconnexion.Show($item);
    this.handleDialogResult(this.dlg);
  }

  speHeureNegative(): void {
    this.modalRef = this.modalService.open(SpeHeureNegativeComponent,
      {
        centered: true,
        backdrop: 'static',
        size: 'xl',
        windowClass: 'ping-box'
      });
    //this.dlg = SpeHeureNegative.Show($item);
    this.handleDialogResult(this.dlg);
  }

  speRegularisation(): void {
    this.modalRef = this.modalService.open(SpeRegularisationComponent,
      {
        centered: true,
        backdrop: 'static',
        size: 'xl',
        windowClass: 'ping-box'
      });
    //this.dlg =SpeRegularisation.Show($item);
    this.handleDialogResult(this.dlg);
  }

  private handleDialogResult(dialogResult: any): void {
    dialogResult.result.then(
      (response: any) => {
        // logique après fermeture du modal
      },
      () => {
        // ne rien faire;
      }
    );
  }

  // Soumettre
  submit($item: any): void {
    Swal.fire({
      title: 'Confirmation',
      text: 'Vous êtes sur le point de créer ce dossier !',
      icon: 'info',
      showCancelButton: true,
      confirmButtonText: 'Oui',
      cancelButtonText: 'Non',
      allowOutsideClick: false
    }).then((result:any) => {
      if (result.isConfirmed) {
        const params = { taskItem: { variables: {} } }; 
        // Logique pour l'envoi de params
      }
    });
  }
}
