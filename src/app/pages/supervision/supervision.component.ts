import { Component, OnInit } from '@angular/core';
import { NgbDateStruct, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ToastrService } from 'ngx-toastr';
import { ApiEngineServices } from 'src/app/shared/services/rest-api.service';
import { Utilities } from 'src/app/shared/services/utilities.service';
import * as FileSaver from 'file-saver';
import { CORBEILLE_ROUTER } from 'src/app/shared/app-corbeille-routers';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-supervision',
  templateUrl: './supervision.component.html',
  styleUrls: ['./supervision.component.scss'],
})
export class SupervisionComponent implements OnInit {

  createdWorkcaseCount = 0;
  runningWorkcaseCount = 0;
  completedWorkcaseCount = 0;
  installedCustomersCount = 0;

  taskByStep = [] as any[];

  isLoadingKpi = false;
  isLoadingCountStep = false;
  modalRef: any;

  typeExtraction: string = '';
  step: string = '';
  stepList: any = Object.keys(CORBEILLE_ROUTER).sort();

  isExtract: boolean = false;
  dateDebut: string = '';
  dateFin: string = '';

  dateNow: Date = new Date();
  dateMax: NgbDateStruct = {
    year: this.dateNow.getFullYear(),
    month: this.dateNow.getMonth() + 1,
    day: this.dateNow.getDate(),
  };

  constructor(
    private _toastr: ToastrService,
    private _apiEngine: ApiEngineServices,
    private _modalService: NgbModal,
    private _util: Utilities
  ) { }

  ngOnInit(): void {
  }

  /** get KPI count */
  getKpi() {
    this.isLoadingKpi = true;

  }

  /** Get count by task step */
  getStepElements() {
    this.isLoadingCountStep = true;
  }

  /**  */
  extractAliveWorkcase(modal: any) {
    this.isExtract = false;
    this.modalRef = this._modalService.open(modal, {
      centered: true,
      backdrop: 'static',
      size: 'md',
      windowClass: 'ping-box',
      scrollable: false,
    });

    this.modalRef.result.then(
      (result : any) => { },
      (dismiss: any) => { }
    );
  }

  /** handle extraction */
  extractWorkcaseDatas() {
    this.isExtract = true;
    if (this.typeExtraction === 'workcase') {
      const params = {
        taskItem: {
          dateDebut: this._util.formatDateToDDMMYYYY(this.dateDebut),
          dateFin: this._util.formatDateToDDMMYYYY(this.dateFin),
          etape: '',
        },
      };
    } else if (this.typeExtraction === 'step') {
      const params = {
        taskItem: {
          dateDebut: this._util.formatDateToDDMMYYYY(this.dateDebut),
          dateFin: this._util.formatDateToDDMMYYYY(this.dateFin),
          etape: this.step,
        },
      };
    }
  }
}
