import { Component, Input, OnInit } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import * as FileSaver from 'file-saver';
import { ToastrService } from 'ngx-toastr';
import Swal from 'sweetalert2';
import { TableDefinition } from '../../components/table/table.component';
import {
  ExcelExporterOptions,
  ExcelExportService
} from '../../services/excel-export.service';
import { ApiMFlowService } from '../../services/rest-api.service';

@Component({
  selector: 'app-view-numero',
  templateUrl: './view-numero.component.html',
  styleUrls: ['./view-numero.component.scss'],
})
export class ViewNumeroComponent implements OnInit {

  @Input() idDossier: any;
  @Input() typeCommande: any;

  numeroList: any[] = [];
  isExtract: boolean = false;

  /** options d'exportation */
  exportOptions: ExcelExporterOptions = {
    headerOpt: {
      imsi: 'IMSI',
      libelleNewFormule: 'Formule',
      libelleNewRatePlan: 'Plan tarifaire',
      libelleOldFormule: 'Ancienne formule',
      libelleOldRatePlan: 'Ancien plan tarifaire',
      lot: 'Lot',
      msisdn: 'Numéro',
      pin: 'PIN',
      puk: 'PUK',
      sim: 'SIM',
    },
    sheetName: 'numero',
    fileName: `numero`,
  };

  /** Definition table tâches */
  tableDefinition: TableDefinition = {
    actionZone: false,
    actionZoneLibelle: '',
    actionZoneIcon: '',
    actionZoneFloat: false,
    upperExportButton: true,
    callToActionText: '',
    tableSize: 'sm',
    refreshButton: false,
    showFilterRow: false,
    activePagination: true,
    selectedItem: false,
    itemsPerPage: 10,
    startIndex: 0,
    lastIndex: 10,
    count: 0,
    loading: false,
    takeAll: true,
    data: [] as any,
    columnsDef: [
      {
        libelle: 'IMSI',
        key: 'imsi',
        type: 'text',
        depth: 0,
        isHref: false,
      },
      {
        libelle: 'Numéro',
        key: 'msisdn',
        type: 'text',
        depth: 0,
        isHref: false,
      },
      {
        libelle: 'Lot',
        key: 'lot',
        type: 'text',
        depth: 0,
        isHref: false,
      },
      {
        libelle: 'SIM',
        key: 'sim',
        type: 'text',
        depth: 0,
        isHref: false,
      },
      {
        libelle: 'PIN',
        key: 'pin',
        type: 'text',
        depth: 0,
        isHref: false,
      },
      {
        libelle: 'PUK',
        key: 'puk',
        type: 'text',
        depth: 0,
        isHref: false,
      },
      {
        libelle: 'Plan tarifaire',
        key: 'libelleNewRatePlan',
        type: 'text',
        depth: 0,
        isHref: false,
      },
      {
        libelle: 'Formule',
        key: 'libelleNewFormule',
        type: 'text',
        depth: 0,
        isHref: false,
      },
    ],
    itemPerPageParam: [
      { libelle: '10 tâches par page', value: 10 },
      { libelle: '30 tâches par page', value: 30 },
      { libelle: '50 tâches par page', value: 50 },
      { libelle: '100 tâches par page', value: 100 },
    ],
    loadItem: () => {
      const params = {
        user: '1',
        isSimpleLoading: false,
        size: this.tableDefinition.itemsPerPage,
        index: this.tableDefinition.startIndex,
        data: {
          dossier: this.idDossier,
        },
      };
      // call service
      this.tableDefinition.loading = true;
      this._apiMflow.getNumeroMobile(params).subscribe(
        (response) => {
          this.tableDefinition.loading = false;
          if (response && !response.hasError) {
            this.numeroList = response.items ? response.items : [];
            this.tableDefinition.count = response.count;
          } else {
            this._toastr.error(
              response.status.message,
              "Erreur, veuillez contacter l'administrateur"
            );
          }
        },
        (erreur) => {
          this.tableDefinition.loading = false;
          this._toastr.error('Problême de communication', 'Erreur');
        }
      );
    },
    onShowDetails: () => {},
    onExportData: () => {
      this.exportOptions.fileName = `numero_${this.idDossier}`;
      this._excelExportService.exportAsExcelFile(
        this.numeroList,
        this.exportOptions
      );
    },
  };

  constructor(
    public _activeModal: NgbActiveModal,
    private _toastr: ToastrService,
    private _excelExportService: ExcelExportService,
    private _apiMflow: ApiMFlowService
  ) {}

  ngOnInit(): void {
    this.tableDefinition.loadItem();
  }

    /** download la liste des numéro */
    downloadNumero(): void {
      this.isExtract = true;
      const params = {
        user: '1',
        data: {
            idDossier: this.idDossier,
            typeOperation: this.typeCommande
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
              `liste_numero_${this.idDossier}.xlsx`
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
