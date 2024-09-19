import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-dropzone',
  templateUrl: './dropzone.component.html',
  styleUrls: ['./dropzone.component.scss']
})
export class DropzoneComponent implements OnInit {

  @Input() maxSizePerFile: number = 5;
  @Input() maxFileNumber: number = 5;
  @Input() nameRestriction: Boolean = true;
  @Input() acceptFileTypeLabel: string = "Excel, PDF";
  @Input() acceptFileTypes: string = "text/csv, application/pdf, application/vnd.ms-excel, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
  @Input() callToActionText: string = "Glissez-déposez ou cliquer pour joindre un fichier";


  @Output() docAdded = new EventEmitter<Object>(); 

  maxSizePerFileInByte: number = this.maxSizePerFile * 1000000;
  documents: any = []

  constructor() { }

  ngOnInit(): void {
  }
  
  /** ***************************************
   * DROPZONE STUFFS ************************
   * ****************************************/


  // on select documents
  onInsertFile(event : any) {
    let newFiles = event.addedFiles;
    let rejectedFiles = event.rejectedFiles;
    
    if (rejectedFiles.length > 0 ) {
      let sizeErrorFiles = "";
      let typeErrorFiles = "";

      rejectedFiles.forEach( (rFile  : any )=> {
        if (rFile.reason === "size") {
          sizeErrorFiles = (sizeErrorFiles === "") ? sizeErrorFiles + rFile.name : sizeErrorFiles + "<br>"+rFile.name;
        } else if (rFile.reason === "type") {
          typeErrorFiles = (typeErrorFiles === "") ? typeErrorFiles + rFile.name : typeErrorFiles + "<br>"+rFile.name;
        }
      })
          
      Swal.fire({
        title: 'Attention !',
        html: `Taille fichier supérieure à la taille maximun de  ${this.maxSizePerFile}Mo :<br> <span style="font-size: 1rem; color: #d23c3c;">${sizeErrorFiles}<span>`, 
       // text: ,
        icon: 'warning'
      })

    }


    // max number restriction
    if (this.documents.length + newFiles.length > this.maxFileNumber) {
      Swal.fire({
        title: 'Attention !',
        text: 'Vous ne pouvez pas joindre plus de ' + this.maxFileNumber + ' fichier(s)',
        icon: 'warning'
      })
      return
    }

    newFiles.forEach((nFile : any) => {
      let doublon = false;
      // same file name restriction
      this.documents.forEach((d : any) => {
        if (nFile.name == d.fileName) {
          Swal.fire({
            title: 'Attention !',
            text: 'Vous avez déjà ajouter ce fichier : ' + nFile.name,
            icon: 'warning'
          })
          doublon = true;
        }
      })
      if (doublon) {
        return
      }

      // read and convert to b64
      this.readFile(nFile).then(fileContent => {
        let file = {} as any;
        fileContent = <string>(fileContent);
        file.data = fileContent;
        file.fileName = nFile.name;
        file.type = nFile.type;
        this.documents.push(file);
      })
    })

    this.docAdded.emit(this.documents);
  }

  // on remove documents
  onRemoveFile(event : any) {
    this.documents.splice(this.documents.indexOf(event), 1);
    this.docAdded.emit(this.documents);
  }

  /** read file and convert in base64 */
  private async readFile(file: File): Promise<string | ArrayBuffer> {
    return new Promise<string | ArrayBuffer | any>((resolve, reject) => {
      const reader = new FileReader();

      reader.onload = e => {
        return resolve((e.target as FileReader).result);
      };

      reader.onerror = e => {
        console.error(`FileReader failed on file ${file.name}.`);
        return reject(null);
      };

      if (!file) {
        console.error('No file to read.');
        return reject(null);
      }
      reader.readAsDataURL(file);
    });
  }

}
