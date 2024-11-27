
import { Component, Inject, Input, OnInit, EventEmitter, Output } from '@angular/core';
import { CommonUtilitiesService } from '../../services/common-utilities.service';
import { DtoServicesService } from '../../services/dto.service';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { ApiEngineServices, ApiMFlowService } from '../../services/rest-api.service';
import { Actor } from '../../app-models';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { FormBuilder } from '@angular/forms';
import { SecurityService } from '../../services/security.service';
@Component({
  selector: 'app-reassign-task',
  templateUrl: './reassign-task.component.html',
  styleUrls: ['./reassign-task.component.scss']
})
export class ReassignTaskComponent {
  dlg = null;
  variablesSearch: any;
  ItemsReassignTask: any;
  $advancedTable: any = {
    title: "",
    columns: [],
    dataSource: [],
  };
  constructor(
    public activeModal: NgbActiveModal,
    private fb: FormBuilder,
    private commonUtilities: CommonUtilitiesService,
    private dto: DtoServicesService,
    private security: SecurityService,
    private apiMFlow : ApiMFlowService,
    private apiEngine:ApiEngineServices
    // public dialogRef: MatDialogRef<CreateReclamationComponent>,
    // @Inject(MAT_DIALOG_DATA) public data: any
  ){ 
  this.variablesSearch = dto.VariablesSearch();
  this.ItemsReassignTask = dto.ItemsReassignTask();

  this.$advancedTable = {
      title: "",
      item: new dto.TaskItem(),
      addItem: false,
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
      startIndex: 1,
      lastIndex: 10,
      count: 0,
      info: null,
      error: null,
      dataSource: [],
      data: [],
      columns: [
          {
              value: 'idDossier',
              isCriteria: true,
              valueShow: 'ID Dossier',
              showThisField: true,
              type: 'text',
              isHref: false
          },
          {
              value: 'idTache',
              isCriteria: true,
              valueShow: 'ID Tâche',
              showThisField: true,
              type: 'text',
              isHref: false
          },
          {
              value: 'etape',
              isCriteria: true,
              valueShow: 'Etape',
              showThisField: true,
              type: 'select',
              isHref: false,
              required: true,
              data: {
                  items: dto.TaskIntervention(),
                  simpleSelect: false,
                  id: "name",
                  showId: "value"
              }
          },
          {
              value: 'dateCreateTask',
              isCriteria: true,
              valueShow: 'Date création tâche',
              showThisField: true,
              type: 'datepicker',
              isHref: false
          }
      ]
          .concat(this.variablesSearch)
          .concat([
              {
                  value: 'acteur',
                  isCriteria: false,
                  valueShow: 'Technicien',
                  showThisField: true,
                  type: 'text',
                  isHref: true,
                  style: {
                      "color": "#ff7518"
                  }
              }
          ]),
      loadItems: function () {
         let params:any={};
          //var params = new commonUtilities.RequestSw(this.startIndex, this.lastIndex, this.takeAll, null, dto.MyOrder.ASC, false, null, null, true);
          params.taskItem = this.item;
          params.taskItem.role = "chefZone";//c'est une variable contenant le nom du rôle
          params.taskItem.items = this.ItemsReassignTask;

          if (!commonUtilities.isNullOrEmptyValue(params.taskItem.etape)) {
             // moduleServiceWeb.getWorkcase(
              apiEngine.reassignTask({ request: params }).subscribe((response) {
                      if (!response.hasError && !response.hasCustomError) 
                        { this.$advancedTable.count = response.count;
                          Enumerable.From(response.listTaskItem).Select(function (x:any)
                           {x.etape = JSON.parse(JSON.stringify(dto.GetLabelTask(x.etape)));
                                  return x;
                              }).ToArray();
                          this.$advancedTable.data = JSON.parse (JSON.stringify(response.listTaskItem));
                          this.$advancedTable.dataSource = JSON.parse(JSON.stringify(this.$advancedTable.data));
                      }
                  },
                  function (error:any) {

                  }
              );
          }
      },
      showDetailsItem: function ($item :any) {
         const dlg = ReassignTask.Show({ item: $item });

         const dlg.result.then(function (response:any) {
              // marquer comme lue
              console.log(response);
              this.$advancedTable.loadItems();

          }, function () {
              // ne rien faire;
          });
      },
      search: function (object:any) {
          if (commonUtilities.objectIsNull(object)) {
              if (this.data.length > 1) {
                  for (var i in object) {
                      if (typeof object[i] === "string") {
                          this.dataSource = JSON.parse(JSON.stringify(Enumerable.From(this.data)).Where(function (x) {
                              return x[i].contains(object[i]);
                          }).Select(function (x:any) {
                              return x;
                          }).ToArray());
                      } else {
                          if (typeof object[i] === "object") {
                              if (!(object[i] instanceof Array)) {
                                  if (commonUtilities.objectIsNull(object[i])) {
                                      for (var p in object[i]) {
                                          this.dataSource = JSON.parse(JSON.stringify(Enumerable.From(this.data)).Where(function (x:any) {
                                              return commonUtilities.isNullOrEmptyValue(x[i][p]) ? false : x[i][p].contains(object[i][p]);
                                          }).Select(function (x:any) {
                                              return x;
                                          }).ToArray());
                                      }
                                  }
                              }
                          }
                      }
                  }
              }
          } else {
              this.dataSource = JSON.parse(JSON.stringify)(this.data);
          }
      },
      searchItem: function (criterias :any) {
          this.item = new dto.TaskItem();
          for (var i = 0; i < criterias.length; i++) {
              var obj = criterias[i];
              if (obj.type == 'object' || obj.type == 'objectdatepicker') {
                  if (obj.type == 'objectdatepicker') {
                      if (!commonUtilities.isNullOrEmptyValue(obj['valueSearch'])) {
                          if (obj['valueSearch'].contains('/')) {
                              obj['valueSearch'] = JSON.parse(JSON.stringify(obj['valueSearch'].replaceAll("/", "-")));
                          }
                      }
                  }
                  var $properties = JSON.parse(JSON.stringify(obj.value.split('.')));
                  var $variable = JSON.parse(JSON.stringify($properties[0]));
                  var $property = JSON.parse(JSON.stringify($properties[obj.depth]));
                  for (var j in this.item) {
                      if (j === $variable) {
                          this.item[j] = {};
                          this.item[j][$property] = JSON.parse(JSON.stringify(obj['valueSearch']));
                      }
                  }
              } else {
                  this.item[obj['value']] = JSON.parse(JSON.stringify(obj['valueSearch']));
              }
          }
          if (!commonUtilities.isNullOrEmptyValue(this.item.etape)) {
              this.loadItems(this.item);
          } else {
              this.search(this.item);
          }
      }
  };

   loadFirstStep = function () {
      Enumerable.From(this.$advancedTable.columns).Where(function (x) {
              return (x.value == "etape" && x.type == "select");
          }).Select(function (x :any) {
              if (commonUtilities.arrayContainItems(dto.TaskIntervention())) {
                  x.valueSearch = dto.TaskIntervention()[0].name;
              }
              return x;
          }).ToArray();
      this.$advancedTable.searchItem(this.$advancedTable.columns);
  };

  var init = function () {
      loadFirstStep();
  }

  init();
}

   }
