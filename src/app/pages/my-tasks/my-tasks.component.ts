import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ToastrService } from 'ngx-toastr';
import { CorrectionRadiusComponent} from 'src/app/corbeille/correction-radius/correction-radius.component';
import { CORBEILLE_DISPLAY_NAME } from 'src/app/shared/app-corbeille-routers';
import { INTERFACESLA, TaskItem } from 'src/app/shared/app-models';
import { TableDefinition } from 'src/app/shared/components/table/table.component';
import { CommonUtilitiesService } from 'src/app/shared/services/common-utilities.service';
import { HeaderCounterService } from 'src/app/shared/services/header-counter.service';
import { ApiEngineServices, ApiMFlowService } from 'src/app/shared/services/rest-api.service';
import { StorageService } from 'src/app/shared/services/storage.service';
import { Utilities } from 'src/app/shared/services/utilities.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-mytasks',
  templateUrl: './my-tasks.component.html',
  styleUrls: ['./my-tasks.component.scss'],
})
export class MyTasksComponent implements OnInit {

  viewModeClassic: any;
  selectedTask: TaskItem | null = null;
  modalRef: any;
  tasksList: TaskItem[] = [] as any;
  rawTaskList: TaskItem[] = [] as any;
  isLoading: boolean = false;
  idDossierFilter: any = null;
  typeClass: string = '';
  myObject:  { [key: string] : any} = CORBEILLE_DISPLAY_NAME;
  constructor(
    private _toastr: ToastrService,
    private _apiEngine: ApiEngineServices,
    private _modalService: NgbModal,
    private _apiMFlow: ApiMFlowService,
    private _headerCounter: HeaderCounterService,
    private _activeRoute: ActivatedRoute,
    private _storageService: StorageService,
    private _util: Utilities,
    private _router: Router,
    private commonUtilities : CommonUtilitiesService
  ) {
    this.viewModeClassic = _storageService.getCurrentViewMode() == 'true' ? true : false;
  }

  /** Definition table tâches */
  taskTableDefinition: TableDefinition = {
    actionZone: false,
    actionZoneLibelle: 'Traiter la tâche',
    actionZoneIcon: 'far fa-hand-paper',
    actionZoneFloat: false,
    callToActionText: "Cliquez sur l'ID tâche ou l'étape pour ouvrir la corbeille",
    tableSize: 'md',
    refreshButton: true,
    showFilterRow: true,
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
        customClass: 'text-center text-uppercase'
      },
      {
        libelle: 'ID dossier',
        key: 'idDossier',
        type: 'text',
        isHref: false,
          customClass: 'text-center text-uppercase'
      },
      {
        libelle: 'ID tâche',
        key: 'idTache',
        type: 'text',
        depth: 0,
        isHref: true,
          customClass: 'text-center text-uppercase'
      },
      {
        libelle: 'Etape',
        key: 'etape',
        type: 'text',
        depth: 0,
        isHref: true,
          customClass: 'text-center text-uppercase'
      },

      {
        libelle: 'Etat',
        key: 'etatWorkcase',
        type: 'text',
        depth: 0,
        isHref: true,
            customClass: 'text-center text-uppercase'
      },

      {
        libelle: 'Date création dossier',
        key: 'dateCreateDossier',
        type: 'date',
        depth: 0,
        isHref: false,
          customClass: 'text-center text-uppercase'
      },

      {
        libelle: 'Date création tâche',
        key: 'dateCreateTask',
        type: 'date',
        depth: 0,
        isHref: false,
          customClass: 'text-center text-uppercase'
      },
      {
        libelle: 'Qualificatif N1',
        key: 'variables.qualificationN1',
        type: 'object',
        depth: 1,
        isHref: false,
          customClass: 'text-center text-uppercase'
      },
      {
        libelle: 'Qualificatif N2',
        key: 'variables.qualificationN2',
        type: 'object',
        depth: 1,
        isHref: false,
          customClass: 'text-center text-uppercase'
      },
      {
        libelle: 'ND',
        key: 'variables.nd',
        type: 'object',
        depth: 1,
        isHref: false,
          customClass: 'text-center text-uppercase'
      },

      {
        libelle: 'Nom Client',
        key: 'variables.nomClient',
        type: 'object',
        depth: 1,
        isHref: false,
          customClass: 'text-center text-uppercase'
      },
      {
        libelle: 'Delai',
        key: 'variables.delai',
        type: 'object',
        depth: 1,
        isHref: false,
        customClass: 'text-center text-uppercase'
      },
    ],
    itemPerPageParam: [
      { libelle: '10 tâches par page', value: 10 },
      { libelle: '20 tâches par page', value: 20 },
      { libelle: '40 tâches par page', value: 40 },
    ],
    loadItem: () => {
      //
      this.tasksList = [];
      this.rawTaskList = [];
      /** get task param in url from taskoffer */
      const taskFromTaskOffer = this._activeRoute.snapshot.paramMap.get('taskFromTaskOffer');
      this.selectedTask = taskFromTaskOffer
        ? JSON.parse(taskFromTaskOffer)
        : null;
      let indexOfSelectedTask = -1;
      //
      const params = {
        startIndex: this.taskTableDefinition.startIndex,
        lastIndex: this.taskTableDefinition.lastIndex,
        takeAll: true,
        orderBy: 'ASC',
      };
      // call service
      this.taskTableDefinition.loading = true;
      this.isLoading = true;
      this._apiEngine.getMyTaskLock(params).subscribe(
        (res) => {
          if (res && !res.hasError && !res.hasCustomError) {
            if (res.listTaskItem && res.listTaskItem.length > 0) {
              // build task list : add display label, move selectedTask (from task offer) to first position
              this.rawTaskList = res.listTaskItem.map((_task: any, index: any) => {
                _task.displayName = this.myObject[_task.etape]
                  ? this.myObject[_task.etape]
                  : '';
                // for selected task from taskOffer
                if (this.selectedTask &&
                  _task.idTache == this.selectedTask.idTache) {
                  indexOfSelectedTask = index;
                }
                return _task;
              });

              // for selected task from taskOffer
              if (this.selectedTask &&
                indexOfSelectedTask &&
                indexOfSelectedTask > 0) {
                this.rawTaskList.splice(indexOfSelectedTask, 1);
                this.rawTaskList.unshift(this.selectedTask);
              }
              this.tasksList = this.rawTaskList;

              // show corbeille of selected task
              if (this.selectedTask) {
                this.viewModeClassic = true;
                this.showDetailsTask(this.selectedTask);
              }
            }
            this.taskTableDefinition.count = this.tasksList.length;
            this._headerCounter.setCountMyTask(this.taskTableDefinition.count);
          } else {
            this._toastr.error(
              res.status ? res.status.message : '',
              "Erreur, veuillez contacter l'administrateur"
            );
          }
          this.taskTableDefinition.loading = false;
          this.isLoading = false;
        },
        (err) => {
          this.taskTableDefinition.loading = false;
          this.isLoading = false;
          this._toastr.error('Problême de communication', 'Erreur');
        }
      );
    },
    onShowDetails: (_item: any, index?: any) => {
      this.viewModeClassic = true;
      this.showDetailsTask(_item);
    },
    searchItem: undefined
  };

  /** variable de corbeille */
  variablesDef: { [key: string]: any }[] = [
    {
      key: 'nomClient',
      label: 'Client',
      icon: 'none',
      align: 'left',
      class: 'col-sm-12',
    },
    /*{
      key: 'technologie',
      label: 'Techno',
      icon: 'none',
      align: 'right',
      class: 'col-sm-6',
    },*/
    {
      key: 'loginClient',
      label: 'Login',
      icon: 'none',
      align: 'left',
      class: 'col-sm-6',
    },
    {
      key: 'nd',
      label: 'ND',
      icon: 'none',
      align: 'right',
      class: 'col-sm-6',
    },
  ];

  ngOnInit() {
    this.getCountTaskOffer();
    this.taskTableDefinition.loadItem();
  }

  /** ouvrir corbeille de la tâche */
  showDetailsTask(task : any, index? : any) {
    if (task.etape) {
      this.selectedTask = task;
      this._router
        .navigateByUrl('mytasks', { skipLocationChange: true })
        .then(() => {
          this._router.navigate([`./corbeille`], {
            skipLocationChange: false,
            relativeTo: this._activeRoute,
            state: {
              data: {
                selectedTask: task,
                viewModeClassic: this.viewModeClassic,
              },
            },
          });
        });
    }
  }

  /** liberer la tâche */
  unlockTask(event : any, task : any) {
    // stop event propagation to avoid opening the task
    event.stopPropagation();

    // traitement
    Swal.fire({
      title: 'Confirmation',
      text: 'Voulez-vous libérer cette tâche ?',
      icon: 'info',
      showCancelButton: true,
      confirmButtonColor: '#f16e00',
      confirmButtonText: 'Oui',
      cancelButtonText: 'Non',
    }).then((choice) => {
      if (choice.value) {
        // build datat
        const param = {
          taskItem: { idTache: task.idTache },
        };
        // call service
        this.isLoading = true;
        this._apiEngine.unlockTask(param).subscribe(
          async (res) => {
            this.isLoading = false;
            if (res && !res.hasError && !res.hasCustomError) {
              this._router
                .navigateByUrl('/', { skipLocationChange: true })
                .then(() => {
                  this._router.navigate([`mytasks`], {});
                });
              // this.taskTableDefinition.loadItem();
            } else {
              this._toastr.error(
                res.status ? res.status.message : '',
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
    });
  }

  /** Handle change view */
  changeView(choice: boolean) {
    this._storageService.saveCurrentViewMode(choice.toString());
    this.viewModeClassic = choice;
    this.selectedTask = null;
    // recharge page mytask
    this._router.navigateByUrl('', { skipLocationChange: true }).then(() => {
      this._router.navigate(['mytasks']);
    })
    // this._router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
    // })
  }

  /** filter data by idDossier */
  filterData(_idDossier : any): void {
    if (!this._util.isNullOrEmpty(_idDossier)) {
      this.tasksList = this.rawTaskList.filter(
        (task) => task.idDossier == _idDossier
      );
    } else {
      this.tasksList = this.rawTaskList;
    }
  }

  /** get le count des tâches de l'utilisateur */
  getCountTaskOffer() {
    // call service
    this.isLoading = true;
    this._apiEngine.getCountTaskOffer({}).subscribe(
      (res) => {
        if (res && !res.hasError && !res.hasCustomError) {
          // send task count
          this._headerCounter.setCountTaskOffer(res.count);
        } else {
          this._toastr.error(
            res.status ? res.status.message : '',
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
  goToCorbeille(){
    console.log('TEST')
    this.getCountTaskOffer();
    this.taskTableDefinition.loadItem();
    }

  /** NOT USED : Open corbeille in modal */
  /*
  openCorbeilleModal(item?) {
   this.modalRef = this._modalService.open(ModalCorbeilleComponent, {
     centered: true,
     backdrop: 'static',
     size: 'lg',
     windowClass: 'ping-box',
     scrollable: false,
   });
   this.modalRef.componentInstance.selectedTask = item;
   this.modalRef.componentInstance.viewModeClassic = this.viewModeClassic;
   this.modalRef.componentInstance.componentRef = SaisieCommercialeComponent;
   this.modalRef.result.then(
     (result) => {

     },
     (dismiss) => {

     }
   );
  }*/

//    getParamsSla(): void {
//     const params = {
//       "user":"1",
//  "isSimpleLoading":false,
//  "data":INTERFACESLA,
//  };
// this._apiMflowTest.paramSla(params).subscribe(
// (res:any)=> {
//   if (res && !res.hasError){
//     let listSla = res.items?res.items:[];
//     // Parcourir la liste des tâches
//     this.tasksList.forEach(
//       task =>{
//         // Vérifier le type de dossier dans les variables de la tâche
//         const typeDossier = task.variables?.typeCommande;
//         // Chercher le SLA correspondant dans la liste
//         const matchingSla = listSla.find((item :any)=> item.libelle === typeDossier);
//          // Si on trouve une correspondance, on assigne le SLA
//         if(matchingSla){
//           task.variables.delai = matchingSla.sla;
//           let delai = parseInt(task.variables.delai.substring(0, task.variables.delai.length - 1));
//                                     task.passDelai = this.commonUtilities.checkDelai(task.dateCreateDossier, delai);
//                                     task.passDelai = task.passDelai.split("/");
//                                     task.delai = task.passDelai[0];
//                                     task.passDelai[0] = delai;
//                                     return task;
//         }
//       }
//     )
//   }
// }
//  )
//   }
}
