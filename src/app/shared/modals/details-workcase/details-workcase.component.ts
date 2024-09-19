import { Component, Input, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import * as FileSaver from 'file-saver';
import { ToastrService } from 'ngx-toastr';
import { VARIABLES_TO_SHOW } from '../../app-config';
import { CORBEILLE_DISPLAY_NAME } from '../../app-corbeille-routers';
import { Commentaire, DocumentW4 } from '../../app-models';
import { TableDefinition } from '../../components/table/table.component';
import { ApiEngineServices } from '../../services/rest-api.service';
import { Utilities } from '../../services/utilities.service';

@Component({
  selector: 'app-details-workcase',
  templateUrl: './details-workcase.component.html',
  styleUrls: ['./details-workcase.component.scss'],
})
export class DetailsWorkcaseComponent implements OnInit {
  @Input() workcase : any;

  active = 1;
  total: number = 0;
  page: number = 1;

  comments: Commentaire[] = [];
  historique: any[] = [];
  documents: DocumentW4[] = [];
  variablesWorkcase: any[] = [];
  ressourcesClient: any[] = [];
myObject:  { [key: string] : any} = CORBEILLE_DISPLAY_NAME;
  modalRef: any;

  isLoadingVariables: boolean = false;
  isLoadingComment: boolean = false;
  isLoadingHistorique: boolean = false;
  isLoadingDocument: boolean = false;
  isLoadingRessources: boolean = false;
  commentsTotalCount: number = 0;
  documentsTotalCount: number = 0;

  /** Table historique */
  historiqueTableDefinition: TableDefinition = {
    hideId: false,
    actionZone: false,
    actionZoneLibelle: '',
    actionZoneIcon: '',
    actionZoneFloat: false,
    callToActionText: '',
    tableSize: 'sm',
    refreshButton: true,
    activePagination: false,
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
        libelle: 'Etape',
        key: 'displayName',
        type: 'text',
        isHref: false,
        depth: 1,
      },
      {
        libelle: 'Acteur',
        key: 'acteur',
        type: 'text',
        isHref: false,
        depth: 1,
      },
      {
        libelle: 'Date de création',
        key: 'dateCreateTask',
        type: 'text',
        isHref: false,
        depth: 1,
      },
      {
        libelle: 'Date de fin',
        key: 'dateEndTache',
        type: 'text',
        isHref: false,
        depth: 1,
      },
      {
        libelle: 'Etat',
        key: 'etat',
        type: 'text',
        isHref: false,
        depth: 1,
        pipe: 'titlecase',
      },
    ],
    itemPerPageParam: [
      { libelle: '10 elements par page', value: 10 },
      { libelle: '15 elements par page', value: 15 },
      { libelle: '20 elements par page', value: 20 },
    ],
    loadItem: () => {
      this.historiqueTableDefinition.loading = true;
      // build datat
      const params = {
        takeAll: true,
        orderBy: 'DESC',
        taskItem: {
          idDossier: this.workcase.idDossier,
        },
      };
      // call service
      this._apiEngine.getWorkcaseDetails(params).subscribe(
        (res) => {
          if (res && !res.hasError && !res.hasCustomError) {
            this.historique = res.listTaskItem.map((_task : any, index : any) => {
              _task.displayName = this.myObject[_task.etape]
                ?this.myObject[_task.etape]
                : '';
              return _task;
            });
            this.historiqueTableDefinition.count = this.historique.length;
          } else {
            this._toastr.error(
              res.status ? res.status.message : '',
              "Erreur de chargement de l'historique"
            );
          }
          this.historiqueTableDefinition.loading = false;
        },
        (err) => {
          this.historiqueTableDefinition.loading = false;
          this._toastr.error(err + 'Problême de communication');
        }
      );
    },
    onShowDetails: () => {},
  };

  /** Table historique */
  variablesTableDefinition = {
    actionZone: false,
    actionZoneLibelle: '',
    actionZoneIcon: '',
    actionZoneFloat: false,
    callToActionText: '',
    tableSize: 'sm',
    refreshButton: false,
    activePagination: false,
    selectedItem: false,
    itemsPerPage: 20,
    startIndex: 0,
    lastIndex: 20,
    count: 0,
    loading: false,
    takeAll: true,
    data: [] as any,
    columnsDef: [
      {
        libelle: 'Nom',
        key: 'key',
        type: 'text',
        isHref: false,
        depth: 1,
      },
      {
        libelle: 'Valeur',
        key: 'valeur',
        type: 'text',
        isHref: false,
        depth: 1,
      },
    ],
    itemPerPageParam: [
      { libelle: '10 elements par page', value: 10 },
      { libelle: '20 elements par page', value: 20 },
      { libelle: '30 elements par page', value: 30 },
    ],
    loadItem: () => {},
    onShowDetails: function (item : any) {},
  };

  constructor(
    public _activeModal: NgbActiveModal,
    private _apiEngine: ApiEngineServices,
    private _toastr: ToastrService,
    private _util: Utilities
  ) {}

  ngOnInit() {
    this.getWorkcaseComments(this.workcase);
    this.getWorkcaseDocuments(this.workcase);
    this.historiqueTableDefinition.loadItem();
    this.getWorkcaseVariables(this.workcase);
  }

  /** telecharger document */
  downloadFile(_doc: DocumentW4): void {
    const fileName = _doc.fileName;
    const linkSource = `data:${_doc.type};base64,${_doc.data}`;
    FileSaver.saveAs(linkSource, fileName);
  }

  /** recupérer les commentaires d'un dossier */
  getWorkcaseComments(_item: any): void {
    this.isLoadingComment = true;
    // build data
    const params = {
      taskItem: {
        idDossier: _item.idDossier,
      },
    };
    // call service
    this._apiEngine.getCommentaireDossier(params).subscribe(
      (res) => {
        this.isLoadingComment = false;
        if (res && !res.hasError && !res.hasCustomError) {
          this.comments = res.commentaires;
          this.commentsTotalCount = res.count ? res.count : 0;
        } else {
          this._toastr.error(
            res.status ? res.status.message : '',
            'Erreur de chargement des commentaires'
          );
        }
      },
      (err) => {
        this.isLoadingComment = false;
        this._toastr.error('Problême de communication', 'Erreur');
      }
    );
  }

  /** recupérer les documents d'un dossier */
  getWorkcaseDocuments(_item: any): void {
    this.isLoadingDocument = true;
    // build datat
    const params = {
      taskItem: {
        idDossier: _item.idDossier,
      },
    };
    // call service
    this._apiEngine.getDocumentDossier(params).subscribe(
      (res) => {
        this.isLoadingDocument = false;
        if (res && !res.hasError && !res.hasCustomError) {
          this.documents = res.documents ? res.documents : [];
          this.documentsTotalCount = res.count ? res.count : 0;
        } else {
          this._toastr.error(
            res.status ? res.status.message : '',
            'Erreur de chargement des documents'
          );
        }
      },
      (err) => {
        this.isLoadingDocument = false;
        this._toastr.error('Problême de communication', 'Erreur');
      }
    );
  }

  /** recupérer les variable du dossier avec l'id tache */
  getWorkcaseVariables(_item: any): void {
    this.isLoadingVariables = true;
    const variableItems = VARIABLES_TO_SHOW.map((_variable) => {
      return {"key": _variable.key};
    });
    const params = {
      listItem : [...variableItems],
      taskItem: {
        idDossier: _item.idDossier,
      },
      orderBy :	"DESC"
    };
    // call service
    this._apiEngine.getWorkcaseVariables(params).subscribe(
      (res) => {
        if (res && !res.hasError && !res.hasCustomError) {
          this.variablesWorkcase = res.listItem ? this._util.orderArray(res.listItem, VARIABLES_TO_SHOW) : [];
          this.variablesTableDefinition.count = res.listItem ? res.listItem.length : 0;
        } else {
          this._toastr.error(
            res.status ? res.status.message : '',
            'Erreur de chargement des variables'
          );
        }
        this.isLoadingVariables = false;
      },
      (err) => {
        this.isLoadingVariables = false;
        this._toastr.error('Problême de communication', 'Erreur');
      }
    );
  }
}
