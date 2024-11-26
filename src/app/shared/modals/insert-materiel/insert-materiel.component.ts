import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { CommonUtilitiesService } from '../../services/common-utilities.service';

interface Materiel {
  quantite: number;
  qteEnStock: number;
  qteStockSupp?: number;
}
interface DataFromParent {
  editRecord: boolean;
  materiel: Materiel;
  typeQte: string;
}
@Component({
  selector: 'app-insert-materiel',
  templateUrl: './insert-materiel.component.html',
  styleUrls: ['./insert-materiel.component.scss']
})
export class InsertMaterielComponent implements OnInit {

  editRecord: boolean | null = null;
  materiel: Materiel = { quantite: 0, qteEnStock: 0 };
  typeQte: string | null = null;
  isSupp: boolean = false;
  minSupp: number = 0;

  constructor(
    private dialogRef: MatDialogRef<InsertMaterielComponent>,
    @Inject(MAT_DIALOG_DATA) public data: DataFromParent,
    private commonUtilities: CommonUtilitiesService
  ) {}

  ngOnInit(): void {
    this.onInit();
  }

  onInit(): void {
    if (!this.commonUtilities.isNullOrEmptyValue(this.data)) {
      this.editRecord = this.data.editRecord;
      this.materiel = this.data.materiel;
      this.typeQte = this.data.typeQte;
    }
  }

  checkQteSupp(): void {
    if (this.materiel.quantite > this.materiel.qteEnStock) {
      this.minSupp = this.materiel.quantite - this.materiel.qteEnStock;
      this.materiel.qteStockSupp = this.minSupp;
      this.isSupp = true;
    } else {
      this.isSupp = false;
      this.materiel.qteStockSupp = 0;
      this.minSupp = 0;
    }
  }

  submit(): void {
    this.dialogRef.close(this.materiel);
  }

  cancel(): void {
    this.dialogRef.close(null);
  }

}
