import { Component } from '@angular/core';
import {Inject, NgModule,CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { CommonUtilitiesService } from '../../services/common-utilities.service';
import Swal from 'sweetalert2';
import { ApiEngineServices } from '../../services/rest-api.service';


@Component({
  selector: 'app-upload-file',
  templateUrl: './upload-file.component.html',
  styleUrls: ['./upload-file.component.scss']
})

export class UploadFileComponent {

  public item: any = {
    documents: []
  };
  public dropzoneConfig = {
    id: 'dropzone',
    maxFiles: 5,
    addFile: (file: any, data: any) => {
      this.item.documents.push({
        fileName: file.customName,
        type: file.type,
        data: data
      });
    },
    removeFile: (file: any) => {
      this.item.documents = this.item.documents.filter((doc :any)=> doc.fileName !== file.customName);
    }
  };

  constructor(
    private commonUtilities: CommonUtilitiesService,
    private apiEngineService:ApiEngineServices,
    private dialogRef: MatDialogRef<UploadFileComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    this.item = data.item;
  }

  public cancel(): void {
    this.dialogRef.close();
  }

  public attachFile(item: any): void {
    if (this.item.documents.length > 0) {
        let params:any={};
      //const params = new this.commonUtilities.RequestSw( 0, 0, false, null, null, true, null,  'Document(s) joint(s) avec succès', true);
      params.taskItem = { ...item };
      params.documents = item.documents;

      this.apiEngineService.attachFile({ request: params }).subscribe(
        (response: any) => {
          if (!response.hasError && !response.hasCustomError) {
            if (response.message?.startsWith('Tentative de duplication')) {
              Swal.fire({
                title: 'Documents',
                text: response.message,
                icon: 'error',
                confirmButtonText: 'OK',
                allowOutsideClick: false
              });
            } else {
              this.dialogRef.close();
            }
          }
        },
        (error: any) => {
          console.error('Erreur lors de l\'envoi des documents', error);
        }
      );
    } else {
      Swal.fire('Information', 'Veuillez joindre un ou plusieurs fichier(s)', 'info');
    }
  }

}
