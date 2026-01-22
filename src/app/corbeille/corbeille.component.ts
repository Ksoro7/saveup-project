import { Component, Input, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import * as FileSaver from 'file-saver';
import { ToastrService } from 'ngx-toastr';
import { CORBEILLE_DISPLAY_NAME } from 'src/app/shared/app-corbeille-routers';
import { CORBEILLE_ROUTER } from '../shared/app-corbeille-routers';
import { Commentaire, DocumentW4, TaskItem } from '../shared/app-models';
import { TableDefinition } from '../shared/components/table/table.component';
import { AttachDocumentComponent } from '../shared/modals/attach-document/attach-document.component';
import { ApiEngineServices } from '../shared/services/rest-api.service';
import { Utilities } from '../shared/services/utilities.service';

@Component({
  selector: 'app-corbeille',
  templateUrl: './corbeille.component.html',
  styleUrls: ['./corbeille.component.scss'],
})
export class CorbeilleComponent implements OnInit {
  @Input() viewModeClassic: any;
  @Input() selectedTask: TaskItem;

  active = 1;
  total: number = 0;
  page: number = 1;
  myObject:  { [key: string] : any} = CORBEILLE_DISPLAY_NAME;
  objet: { [key: string] : any} =CORBEILLE_ROUTER;
  isLoadingVariables: boolean = false;
  isLoadingComment: boolean = false;
  isLoadingHistorique: boolean = false;
  isLoadingDocument: boolean = false;
  commentsTotalCount: number = 0;
  documentsTotalCount: number = 0;

  comments: Commentaire[] = [];
  historique: any[] = [];
  documents: DocumentW4[] = [];
  isSubmit: boolean = false;
  isUnlock: boolean = false;
  modalRef: any;

  constructor(
    public _activeModal: NgbActiveModal,
    private _modalService: NgbModal,
    private _activeRoute: ActivatedRoute,
    // private _corbeilleService: CorbeilleService,
    private _apiEngine: ApiEngineServices,
    private _toastr: ToastrService,
    private _util: Utilities,
    private _router: Router
  ) {
    /** Get task from history */
    const dataFromRoute = history.state.data;
    this.selectedTask = dataFromRoute ? dataFromRoute.selectedTask : [];
    this.viewModeClassic = dataFromRoute
      ? dataFromRoute.viewModeClassic
      : false;
  }

  /** Table historique */
  historiqueTableDefinition: TableDefinition = {
    hideId: true,
    actionZone: false,
    actionZoneLibelle: '',
    actionZoneIcon: '',
    actionZoneFloat: false,
    callToActionText: '',
    tableSize: 'sm',
    refreshButton: false,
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
        key: 'labelEtape',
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
          idDossier: this.selectedTask.idDossier,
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

  ngOnInit() {
    if (history.state.data) {
      // Get history, Comment and Document
      this.historiqueTableDefinition.loadItem();
      this.getWorkcaseComments(this.selectedTask);
      this.getWorkcaseDocuments(this.selectedTask);

      // Go to corbeille
      const corbeilleRoute = this.objet[this.selectedTask.etape];
      if (!corbeilleRoute) {
        this._toastr.error(
          `Etape non supportée: ${this.selectedTask.etape}`,
          'Corbeille introuvable'
        );
        this._router.navigate(['/mytasks']);
        return;
      }

      this._router.navigate([`./${corbeilleRoute}`], {
        skipLocationChange: false,
        relativeTo: this._activeRoute,
        state: {
          data: {
            task: this.selectedTask,
            viewModeClassic: this.viewModeClassic,
          },
        },
      });
    } else {
      // redirect to parent if user actualize or goToUrl
      this._router.navigate(['/mytasks']);
    }
  }

  /** open modal for upload document */
  uploadFile(item: { idDossier: any }) {
    this.modalRef = this._modalService.open(AttachDocumentComponent, {
      centered: true,
      backdrop: 'static',
      size: 'lg',
      windowClass: 'ping-box',
      scrollable: false,
    });

    this.modalRef.componentInstance.idDossier = item.idDossier;
    this.modalRef.result.then(
      (result: any) => {
        this.getWorkcaseDocuments(item);
      },
      (dismiss: any) => {
        // nothing
      }
    );
  }

  /** telecharger document */
  downloadFile(_doc: DocumentW4) {
    const fileName = _doc.fileName;
    const linkSource = `data:${_doc.type};base64,${_doc.data}`;
    FileSaver.saveAs(linkSource, fileName);
  }

  /** delete document */
  deleteFile(_doc: any) {}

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
        if (res && !res.hasError && !res.hasCustomError) {
          this.comments = res.commentaires;
          this.commentsTotalCount = res.count ? res.count : 0;
        } else {
          this._toastr.error(
            res.status ? res.status.message : '',
            'Erreur de chargement des commentaires'
          );
        }
        this.isLoadingComment = false;
      },
      (err) => {
        this.isLoadingComment = false;
        this._toastr.error(err + 'Problême de communication');
      }
    );
  }

  /** recupérer les documents d'un dossier */
  getWorkcaseDocuments(_item: any): void {
    this.isLoadingDocument = true;
    // build data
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
        // this._toastr.error(err + 'Problême de communication');
      }
    );
  }

  /** recupérer les variable du dossier avec l'id tache */
  getWorkcaseVariables(item: { idDossier: any }) {
    return new Promise((resolve, reject) => {
      this.isLoadingVariables = true;
      // build datat
      let data = {
        taskItem: {
          idDossier: item.idDossier,
        },
      };
      // call service
      this._apiEngine.getWorkcaseVariables(data).subscribe(
        (res) => {
          this.isLoadingVariables = false;
          if (res && !res.hasError && !res.hasCustomError) {
            let variables = res.listItem ? res.listItem : [];
            resolve(variables);
          } else {
            this._toastr.error(
              res.status ? res.status.message : '',
              'Erreur de chargement des variables'
            );
          }
        },
        (err) => {
          this.isLoadingVariables = false;
          // this._toastr.error(err + 'Problême de communication');
        }
      );
    });
  }
}
