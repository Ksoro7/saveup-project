
import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { CommonUtilitiesService } from '../../services/common-utilities.service';
import { DtoServicesService } from '../../services/dto.service';
@Component({
  selector: 'app-spe-radius-logs',
  templateUrl: './spe-radius-logs.component.html',
  styleUrls: ['./spe-radius-logs.component.scss']
})
export class SpeRadiusLogsComponent implements OnInit{
  item: any; // Paramètre reçu du parent
  advancedTable: any;

  constructor(
    private dialogRef: MatDialogRef<SpeRadiusLogsComponent>,
    private commonUtilities: CommonUtilitiesService,
    private dto: DtoServicesService,
    @Inject(MAT_DIALOG_DATA) public data: any // Injection de données venant du parent
  ) {
    this.item = data;
  }

  ngOnInit(): void {
    this.initializeAdvancedTable();
  }
  initializeAdvancedTable(): void {
    // Initialisation des propriétés de $advancedTable
    this.advancedTable = {
      title: '',
      item: new this.dto.TaskItem(),
      addItem: false,
      delete: false,
      search: true,
      unlock: false,
      modify: false,
      showDetails: false,
      action: false,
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
        {
          value: 'identite',
          isCriteria: true,
          valueShow: 'Login',
          showThisField: true,
          type: 'text',
          isHref: false
        },
        {
          value: 'login',
          isCriteria: true,
          valueShow: 'Date',
          showThisField: true,
          type: 'text',
          isHref: false
        },
        {
          value: 'numAdsl',
          isCriteria: true,
          valueShow: 'Réponse',
          showThisField: true,
          type: 'text',
          isHref: false
        }
      ],
      loadItems: () => this.loadItems()
    };
  }

  loadItems(): void {
    const params = this.commonUtilities.RequestSw(0, 0, false, '', '', false, '', '', true);
    // Logique de chargement des items avec les paramètres
  }
  cancel(): void {
    this.dialogRef.close(); // Fermer la modal
  }
}
