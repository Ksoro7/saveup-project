
import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { CommonUtilitiesService } from '../../services/common-utilities.service';
import { DtoServicesService } from '../../services/dto.service';
import { ApiEngineServices, ApiMFlowService } from '../../services/rest-api.service';
import { TaskItem } from '../../app-models';
import { TableDefinition } from '../../components/table/table.component';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { CORBEILLE_DISPLAY_NAME } from '../../app-corbeille-routers';
import { HeaderCounterService } from '../../services/header-counter.service';
import { Utilities } from '../../services/utilities.service';
@Component({
  selector: 'app-reassign-task-bl',
  templateUrl: './reassign-task-bl.component.html',
  styleUrls: ['./reassign-task-bl.component.scss']
})
export class ReassignTaskBlComponent implements OnInit {
  tasksList: TaskItem[] = [] as any;
  isLoading: boolean = false;
  myObject:  { [key: string] : any} = CORBEILLE_DISPLAY_NAME;
  constructor(
    private _apiEngine: ApiEngineServices,
    public _apiMFlow: ApiMFlowService,
    private _toastr: ToastrService,
    public _headerCounter: HeaderCounterService,
    public _util: Utilities,
    public _router: Router
  ) {}

  /** Definition table tâches offres */
  taskTableDefinition: TableDefinition = {
    hideId: false,
    actionZone: false,
    showFilterRow: true,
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
        libelle: 'Technologie',
        key: 'variables.technologie',
        type: 'object',
        displayFormat: 'pill',
        depth: 1,
        isHref: false,
        customClass : 'text-center text-uppercase'
      },
      {
        libelle: 'ID dossier',
        key: 'idDossier',
        type: 'text',
        isHref: false,
        customClass : 'text-center'
      },
      {
        libelle: 'ID tâche',
        key: 'idTache',
        type: 'text',
        depth: 0,
        isHref: true,
        customClass : 'text-center'
      },
      {
        libelle: 'Etape',
        key: 'etape',
        type: 'text',
        depth: 0,
        isHref: true,
      },

      // {
      //   libelle: 'Date création dossier',
      //   key: 'dateCreateDossier',
      //   type: 'date',
      //   depth: 0,
      //   isHref: false,
      //   customClass : 'text-center'
      // },

      {
        libelle: 'Date création tâche',
        key: 'dateCreateTask',
        type: 'date',
        depth: 0,
        isHref: false,
        customClass : 'text-center'
      },
      // {
      //   libelle: 'Qualificatif N1',
      //   key: 'variables.qualificationN1',
      //   type: 'object',
      //   depth: 1,
      //   isHref: false,
      //   customClass : 'text-center'
      // },
      // {
      //   libelle: 'Qualificatif N2',
      //   key: 'variables.qualificationN2',
      //   type: 'object',
      //   depth: 1,
      //   isHref: false,
      //   customClass : 'text-center'
      // },
      {
        libelle: 'Login',
        key: 'variables.loginClient',
        type: 'text',
        depth: 1,
        isHref: false,
      },
      {
        libelle: 'ND',
        key: 'variables.nd',
        type: 'object',
        depth: 1,
        isHref: false,
        customClass : 'text-center'
      },
      {
        libelle: 'Nom Client',
        key: 'variables.nomClient',
        type: 'object',
        depth: 1,
        isHref: false,
      },
     
      // {
      //   libelle: 'Nom Client',
      //   key: 'variables.nomClient',
      //   type: 'text',
      //   depth: 1,
      //   isHref: false,
      // },
      {
        libelle: 'Prestataire',
        key: 'variables.prestataire',
        type: 'text',
        depth: 1,
        isHref: false,
      },
      {
        libelle: 'TechnicienBL',
        key: 'acteur',
        type: 'text',
        depth: 1,
        isHref: false,
      },
      // {
      //   libelle: 'Delai',
      //   key: 'variables.delai',
      //   type: 'object',
      //   depth: 1,
      //   isHref: false,
      // },
      
    ],
    itemPerPageParam: [
      { libelle: '10 tâches par page', value: 10 },
      { libelle: '20 tâches par page', value: 20 },
      { libelle: '40 tâches par page', value: 40 },
    ],
    loadItem: () => {
      const params = {
        startIndex: this.taskTableDefinition.startIndex,
        lastIndex: this.taskTableDefinition.lastIndex,
        takeAll: true,
        operatorToUse:"NONE",
        orderBy: 'ASC',

      };
      // call service
      this.taskTableDefinition.loading = true;
      this._apiEngine.getReassingTaskItem(params).subscribe(
        (res) => {
          this.isLoading = false;
          if (res && !res.hasError && !res.hasCustomError) {
            if (res.listTaskItem && res.listTaskItem.length > 0) {
              this.tasksList = res.listTaskItem.map((_task : any) => {
                _task.displayName = this.myObject[_task.etape]
                  ? this.myObject[_task.etape]
                  : '';
                return _task;
              });
            }
            this.taskTableDefinition.count = this.tasksList.length;
            this._headerCounter.setCountTaskOffer(this.taskTableDefinition.count);
          } else {
            this._toastr.error(
              res.status ? res.status.message : '',
              "Erreur, veuillez contacter l'administrateur"
            );
          }
          this.taskTableDefinition.loading = false;
        },
        (err) => {
          this.taskTableDefinition.loading = false;
          this._toastr.error('Problême de communication', 'Erreur');
        }
      );
    },
    onShowDetails: (_item: TaskItem) => {
      this.checkTaskAvailable(_item)
        .then((locked) => {
          if (locked) {
            // this._router.navigate(['mytasks', _item.idTache]);
            this._router.navigate(['mytasks', { taskFromTaskOffer: JSON.stringify(_item) }]);
          } else {
            this._toastr.info(
              'Oops, tâche déjà prise par un autre utilisateur',
              "Echec d'assignation !"
            );
          }
        })
        .catch((_err) => {});
    },
  };

  ngOnInit() {
    this.taskTableDefinition.loadItem();
    this.getCountMyTaskLock();
    this.countNumeroDisponible();
  }

  /** get le count des tâches de l'utilisateur */
  getCountMyTaskLock() {
    // call service
    this.isLoading = true;

    this._apiEngine.getCountMyTaskLock({}).subscribe(
      (res) => {
        if (res && !res.hasError && !res.hasCustomError) {
          // send task count
          this._headerCounter.setCountMyTask(res.count);
        } else {
          this._toastr.error((res.status) ? res.status.message : "",
            "Erreur, veuillez contacter l'administrateur"
          );
        }
      },
      (err) => {
        this.isLoading = false;
        this._toastr.error('Problême de communication', 'Erreur');
      }
    );
  }

  /** Get nombre de numero disponible */
  countNumeroDisponible(): void {
    const params = {
      user: '1',
      isSimpleLoading: true,
      data: {
        status: '1',
      },
    };

    this._apiMFlow.countNumero(params).subscribe(
      (response:any) => {
        if (response && !response.hasError && !response.hasCustomError) {
          this._headerCounter.setCountNumeroDisponible(response.count);
        } else {
          this._toastr.error(
            response.message ? response.message : '',
            'Erreur de récupération de la disponibilité des numéros !'
          );
        }
      },
      (error:any) => {
        this._toastr.error(error + 'Problême de communication');
      }
    );
  }

  /** check if task is already assign and lock */
  checkTaskAvailable(_taskItem: TaskItem) {
    return new Promise((resolve, reject) => {
      const params = {
        startIndex: 0,
        lastIndex: 10,
        takeAll: true,
        orderBy: 'ASC',
        taskItem: _taskItem,
      };

      this._apiEngine.checkTaskStatus(params).subscribe(
        (res) => {
          this.isLoading = false;
          if (res && !res.hasError && !res.hasCustomError) {
            resolve(res.locked);
          } else {
            this._toastr.error(
              res.status ? res.status.message : '',
              "Erreur, veuillez contacter l'administrateur"
            );
            reject('error');
          }
          this.taskTableDefinition.loading = false;
        },
        (err) => {
          this.taskTableDefinition.loading = false;
          this._toastr.error('Problême de communication', 'Erreur');
          reject(err);
        }
      );
    });
  }

  /** Load task variable and workcase task list for historique */
  getWorkcaseVariable(_taskItem: TaskItem) {
    return new Promise((result, reject) => {
      const params = {
        startIndex: 0,
        lastIndex: 10,
        takeAll: true,
        orderBy: 'ASC',
        taskItem: _taskItem,
      };

      this._apiEngine.getWorkcaseDetails(params).subscribe(
        (res) => {
          this.isLoading = false;
          if (res && !res.hasError && !res.hasCustomError) {
            const task = res.listTaskItem.find(
              (task : any) => task.idTache === _taskItem.idTache
            );

            // define displayName name for historique
            const workcaseTaskList = res.listTaskItem.map((_task : any) => {
              _task.displayName = this.myObject[_task.etape]
                ?this.myObject[_task.etape]
                : '';
              return _task;
            });
            result({ task, workcaseTaskList });
          } else {
            reject('error');
            this._toastr.error(
              res.status ? res.status.message : '',
              "Erreur, veuillez contacter l'administrateur"
            );
          }
          this.taskTableDefinition.loading = false;
        },
        (err) => {
          this.taskTableDefinition.loading = false;
          this._toastr.error('Problême de communication', 'Erreur');
          reject(err);
        }
      );
    });
  }
}
