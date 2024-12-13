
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
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ReassignTaskComponent } from '../reassign-task/reassign-task.component';
import { FrmReassignTaskBlComponent } from 'src/app/corbeille/frm-reassign-task-bl/frm-reassign-task-bl.component';
import { FrmReassignTaskComponent } from 'src/app/corbeille/frm-reassign-task/frm-reassign-task.component';
@Component({
  selector: 'app-reassign-task-bl',
  templateUrl: './reassign-task-bl.component.html',
  styleUrls: ['./reassign-task-bl.component.scss']
})
export class ReassignTaskBlComponent implements OnInit {
  variablesSearch: any;
  itemsReassignTask: any;
  reassignTaskBl:any;
  item:any;
  data:any;
  dataSource:any;
  dlg :any;
  modalRef: any;

  tasksList: TaskItem[] = [] as any;
  isLoading: boolean = false;
  myObject:  { [key: string] : any} = CORBEILLE_DISPLAY_NAME;
  constructor(
    private _apiEngine: ApiEngineServices,
    public _apiMFlow: ApiMFlowService,
    private _toastr: ToastrService,
    public _headerCounter: HeaderCounterService,
    public _util: Utilities,
    public _router: Router,
    private dto : DtoServicesService,
    private CommonUtilities :CommonUtilitiesService,
    private _modalService: NgbModal,
  ) {}
  /** Definition table tâches offres */
  taskTableDefinition: TableDefinition = {
    title: "",
    item: new this.dto.TaskItem(),
    addItem: false,
    showFilterRow: true,
    delete: false,
    search: true,
    unlock: false,
    modify: false,
    showDetails: false,
    detailsWorkcase: false,
    checkedItem: false,
    selectItem: false,
    takeAll: true,
    itemsPerPage: 10,
    startIndex: 0,
    lastIndex: 8,
    count: 0,
    info: null,
    error: null,
    dataSource: [],
    data: [],
    columnsDef: [
      // {
        {
          libelle: 'Technologie',
          key: 'variables.technologie',
          type: 'object',
          displayFormat: 'pill',
          depth: 0,
          isHref: false,
          customClass: 'text-center text-uppercase'
        },
      {
        libelle: 'ID dossier',
        key: 'idDossier',
        type: 'text',
        isHref: false,
        customClass: 'text-center'
      },
      {
        libelle: 'ID tâche',
        key: 'idTache',
        type: 'text',
        depth: 1,
        isHref: false,
        customClass: 'text-center'
      },
      {
        libelle: 'Etape',
        key: 'etape',
        type: 'text',
        depth: 1,
        isHref: false,
        customClass: 'text-center',
        data: {
          items: this.dto.TaskInterventionBl(),
          simpleSelect: false,
          id: 'name',
          showId: 'value',
        },
      },
      {
        libelle: 'Date création tâche',
        key: 'dateCreateTask',
        type: 'date',
        depth: 1,
        isHref: false,
        customClass: 'text-center'
      },
      {
        libelle: 'Login',
        key: 'variables.loginClient',
        type: 'text',
        depth: 1,
        isHref: false,
        customClass: 'text-center'
      },
      {
        libelle: 'ND',
        key: 'variables.nd',
        type: 'object',
        depth: 1,
        isHref: false,
        customClass: 'text-center'
      },
      {
        libelle: 'Nom Client',
        key: 'variables.nomClient',
        type: 'object',
        depth: 1,
        isHref: false,
        customClass: 'text-center'
      },
      {
        libelle: 'Prestataire',
        key: 'variables.prestataire',
        depth: 1,
        type: 'object',
        isHref: false,
        customClass: 'text-center'
    },                  

      {
        libelle: 'TechnicienBL',
        key: 'acteur',
        type: 'text',
        depth: 1,
        isHref: false,
        customClass: 'text-center'
      },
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
        orderBy: 'DESC',
        // role: "chefZone",
        taskItem:{
      'documents':[],
      'etape':'technicienBl',
      'items': this.itemsReassignTask,
      'role':'blFibre',
      'variables':{},


        }

      };
      // console.log('ITEM',this.item)
      // call service

      this.taskTableDefinition.loading = true;
      if (!this.CommonUtilities.isNullOrEmptyValue(params.taskItem.etape)) {
        this._apiEngine.getReassingTaskItem(params).subscribe(
          (res) => {
            this.isLoading = false;
            if (res && !res.hasError && !res.hasCustomError) {
              if (res.listTaskItem && res.listTaskItem.length > 0) {
                this.tasksList = res.listTaskItem.map((_task: any) => {
                  _task.displayName = this.myObject[_task.etape]
                    ? this.myObject[_task.etape]
                    : '';
                  return _task;

                });
                console.log('TASKLIST:',this.tasksList)
              }
              this.taskTableDefinition.count = this.tasksList.length;
              this.dto.GetLabelTask(this.taskTableDefinition.count);
              // this.tasksList= JSON.parse(JSON.stringify(res.listTaskItem));
              // this.taskTableDefinition.dataSource = JSON.parse(JSON.stringify(this.taskTableDefinition.data));
   
            //   this.taskTableDefinition.data = angular.copy(response.listTaskItem);
            //  this.taskTableDefinition.dataSource = angular.copy(this.taskTableDefinition.data);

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
      }

    },
    // onShowDetails: (_item: TaskItem) => {
    //   this.checkTaskAvailable(_item)
    //     .then((locked) => {
    //       if (locked) {
    //         // this._router.navigate(['mytasks', _item.idTache]);
    //         this._router.navigate(['mytasks', { taskFromTaskOffer: JSON.stringify(_item) }]);
    //       } else {
    //         this._toastr.info(
    //           'Oops, tâche déjà prise par un autre utilisateur',
    //           "Echec d'assignation !"
    //         );
    //       }
    //     })
    //     .catch((_err) => { });
    // },

    
    onShowDetails: ($item :any) =>{ 
      
this.modalRef = this._modalService.open(FrmReassignTaskBlComponent, {
  centered: true,
  backdrop: 'static',
  size: 'lg',
  windowClass: 'ping-box',
  scrollable: false,
});
console.log('itemitem',$item ) 
  this.modalRef.componentInstance.item = $item;
  
  },
    actionZone: false,
    actionZoneLibelle: '',
    actionZoneIcon: '',
    actionZoneFloat: false,
    callToActionText: '',
    refreshButton: false,
    selectedItem: false,
    tableSize: '',
    activePagination: false,
    loading: false,
    searchItem: undefined
  };

  ngOnInit() {
    this.variablesSearch = this.dto.VariablesSearch();
    this.itemsReassignTask = this.dto.ItemsReassignTask();
    this.taskTableDefinition.loadItem();
    this.getCountMyTaskLock();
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

      this._apiEngine.getListActorByRole(params).subscribe(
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
  search(object: any): void {
    if (this.CommonUtilities.objectIsNull(object)) {
      if (this.data.length > 1) {
        for (const key in object) {
          if (typeof object[key] === 'string') {
            this.dataSource = this.data.filter((item:any) =>
              item[key]?.includes(object[key])
            );
          } else if (typeof object[key] === 'object' && !Array.isArray(object[key])) {
            if (this.CommonUtilities.objectIsNull(object[key])) {
              for (const subKey in object[key]) {
                this.dataSource = this.data.filter((item:any) =>
                  item[key]?.[subKey]?.includes(object[key][subKey])
                );
              }
            }
          }
        }
      }
    } else {
      this.dataSource = [...this.data]; 
    }
  }
  searchItem(criterias: any[]): void {
    this.item = {}; // Réinitialise l'objet TaskItem

    criterias.forEach((criteria) => {
      const obj = criteria;

      if (obj.type === 'object' || obj.type === 'objectdatepicker') {
        if (obj.type === 'objectdatepicker') {
          if (!this.CommonUtilities.isNullOrEmptyValue(obj['valueSearch'])) {
            if (obj['valueSearch'].includes('/')) {
              obj['valueSearch'] = obj['valueSearch'].replaceAll('/', '-');
            }
          }
        }

        const properties = obj.value.split('.');
        const variable = properties[0];
        const property = properties[obj.depth];

        if (this.item[variable] === undefined) {
          this.item[variable] = {};
        }

        this.item[variable][property] = obj['valueSearch'];
      } else {
        this.item[obj['value']] = obj['valueSearch'];
      }
    });

    if (!this.CommonUtilities.isNullOrEmptyValue(this.item.etape)) {
      this.taskTableDefinition.loadItem(this.item);
    } else {
      this.search(this.item);
    }
  }

  loadFirstStep() {
    this.taskTableDefinition.columnsDef
      .filter((x:any) => x.value === 'etape' && x.type === 'select')
      .forEach((x:any) => {
        const taskInterventions = this.dto.TaskIntervention();
        if (this.CommonUtilities.arrayContainItems(taskInterventions)) {
          x.valueSearch = taskInterventions[0].name;
        }
      });

    this.taskTableDefinition.searchItem(this.taskTableDefinition.columnsDef);
  }
  init() {
    this.loadFirstStep();
  }
}
