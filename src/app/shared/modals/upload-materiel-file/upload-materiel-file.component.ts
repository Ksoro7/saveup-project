import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { CommonUtilitiesService } from '../../services/common-utilities.service';

@Component({
  selector: 'app-upload-materiel-file',
  templateUrl: './upload-materiel-file.component.html',
  styleUrls: ['./upload-materiel-file.component.scss']
})
export class UploadMaterielFileComponent implements OnInit {
  public lang: string = 'fr';
  public initData: string;
  public vm : any = {
    gridOptions : {
    enableColumnResizing: true,
    columnDefs: [],
    data: []
  }
 };
  constructor(
    private commonUtilities: CommonUtilitiesService,
    private dialogRef: MatDialogRef<UploadMaterielFileComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    this.initData = data;
  }

  ngOnInit(): void {
    setTimeout(() => {
      this.handleWindowResize();
    }, 30);
  }

  private handleWindowResize(): void {
    // Adjust the grid dimensions when window size changes
    // Implement grid resize logic if using a specific library
  }

  public reset(): void {
    this.vm.gridOptions.data = [];
    this.vm.gridOptions.columnDefs = [];
  }

  public cancel(): void {
    this.dialogRef.close(null);
  }

  public submit(vm : any): void {
    if (this.commonUtilities.isNullOrEmptyValue(this.vm.gridOptions.data)) {
      alert('Veuillez charger un fichier Excel au format défini !');
    } else {
      const confirmation = confirm('Voulez-vous insérer les materiels de ce fichier ?');
      if (confirmation) {
        const tempData = this.vm.gridOptions.data;
        this.dialogRef.close(tempData);
      }
    }
  }

  public downloadTemplate(): void {
    let templatePath = 'import-templates/templ_import_materiel.xlsx';
    switch (this.initData) {
      case 'supplementaire':
      case 'servi':
        window.location.href = templatePath;
        break;
      default:
        window.location.href = templatePath;
    }
  }
}
