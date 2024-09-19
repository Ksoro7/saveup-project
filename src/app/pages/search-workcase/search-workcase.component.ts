import {
  Component,
  ElementRef,
  OnInit,
  Renderer2,
  ViewChild,
} from '@angular/core';
import {
  NgbDate,
  NgbDateParserFormatter,
  NgbInputDatepicker,
  NgbModal,
} from '@ng-bootstrap/ng-bootstrap';
import { ToastrService } from 'ngx-toastr';
import { TYPE_COURRIER } from 'src/app/shared/app-config';
import { STATES_WORKCASE } from 'src/app/shared/app-models';
import { DetailsWorkcaseComponent } from 'src/app/shared/modals/details-workcase/details-workcase.component';
import {
  ApiEngineServices,
  ApiMFlowService,
} from 'src/app/shared/services/rest-api.service';
import { Utilities } from 'src/app/shared/services/utilities.service';
import { TableDefinition } from '../../shared/components/table/table.component';

@Component({
  selector: 'app-search-workcase',
  templateUrl: './search-workcase.component.html',
  styleUrls: ['./search-workcase.component.scss'],
})
export class SearchWorkcaseComponent implements OnInit {
  // data list
  commercialList: any = [];
  typeCourrierList: any[] = TYPE_COURRIER;
  stateWorkcaseList: any[] = STATES_WORKCASE;

  /** variable for datePicker */
  startDate?: any;
  maxDate?: any;
  minDate?: any;
  hoveredDate?: any;
  fromDate: any;
  toDate: any;
  model: any;
  modalRef: any;

  /** Handle style of datePicker */
  @ViewChild('dpicker') input!: NgbInputDatepicker;
  @ViewChild('myRangeInput') myRangeInput!: ElementRef;

  isHovered = (date: any) =>
    this.fromDate &&
    !this.toDate &&
    this.hoveredDate &&
    date.after(this.fromDate) &&
    date.before(this.hoveredDate);
  isInside = (date: any) => date.after(this.fromDate) && date.before(this.toDate);
  isRange = (date : any) =>
    date.equals(this.fromDate) ||
    (this.toDate && date.equals(this.toDate)) ||
    this.isInside(date) ||
    this.isHovered(date);

  searchResult: {}[] = [];

  /** search criteria variable */
  etatWorkcase: string | number = '4';
  periode: any = null;
  idDossier: string | number = '';
  variablesCriteria: any = {
    idDossier: '',
    compteClient: '',
    nom: '',
    commercial: '',
    typeCourrier: '',
  };

  /** Definition table resultats */
  resultTableDefinition: TableDefinition = {
    hideId: true,
    actionZone: false,
    actionZoneLibelle: 'Plus de détails..',
    actionZoneIcon: 'far fa-info',
    actionZoneFloat: false,
    callToActionText:
      "Cliquez sur l'ID dossier pour voir les détails du dossier",
    tableSize: 'md',
    refreshButton: false,
    activePagination: true,
    selectedItem: false,
    loading: false,
    itemsPerPage: 10,
    startIndex: 0,
    lastIndex: 5,
    count: 0,
    takeAll: true,
    data: [] as any,
    columnsDef: [
      {
        libelle: 'ID dossier',
        key: 'idDossier',
        type: 'text',
        isHref: true,
        customClass : 'text-center'
      },
      {
        libelle: 'Date création',
        key: 'dateCreateDossier',
        type: 'date',
        depth: 0,
        isHref: false,
        customClass : 'text-center'
      },
      {
        libelle: 'Etat',
        key: 'etatWorkcase',
        type: 'text',
        depth: 0,
        isHref: false,
        customClass : 'text-center'
      },
      {
        libelle: 'Compte client',
        key: 'variables.compteClient',
        type: 'object',
        depth: 1,
        isHref: false,
        customClass : 'text-center'
      },
      {
        libelle: 'Client',
        key: 'variables.nom',
        type: 'object',
        depth: 1,
        isHref: false,
        customClass : 'text-center'
      },
      {
        libelle: 'Mobile',
        key: 'variables.mobileClient',
        type: 'object',
        depth: 1,
        isHref: false,
        customClass : 'text-center'
      },
      {
        libelle: 'Commercial',
        key: 'variables.commercial',
        type: 'object',
        depth: 1,
        isHref: false,
        customClass : 'text-center'
      },
      {
        libelle: 'Type courrier',
        key: 'variables.typeCourrier',
        type: 'object',
        depth: 1,
        isHref: false,
        customClass : 'text-center'
      }
    ],
    itemPerPageParam: [
      { libelle: '10 dossiers par page', value: 10 },
      { libelle: '20 dossiers par page', value: 20 },
      { libelle: '40 dossiers par page', value: 40 },
    ],
    loadItem: () => {
      this.searchResult = [];
      this.resultTableDefinition.data = [];

      // build periode
      let begin = '';
      let end = '';
      if (!this._util.isNullOrEmpty(this.periode)) {
        const periodes = this.periode.split(' - ');
        begin = periodes[0];
        end = periodes[1];
      }

      // build req data
      const params = {
        lastIndex: this.resultTableDefinition.lastIndex,
        orderBy: 'DESC',
        taskItem: {
          idDossier: this.idDossier,
          etatWorkcase: this.etatWorkcase,
          nombreItem : this.resultTableDefinition.lastIndex,
          dateDebut: begin,
          dateFin: end,
          variables: this.variablesCriteria
        }
      };

      // call service
      this.resultTableDefinition.loading = true;
      this._apiEngine.searchWorkcase(params).subscribe(
        (res) => {
          this.resultTableDefinition.loading = false;
          if (res && !res.hasError && !res.hasCustomError) {
            this.searchResult = res.listTaskItem ? res.listTaskItem : [];
            this.resultTableDefinition.count = res.listTaskItem ? res.listTaskItem.length : 0;
          }
        },
        (err) => {
          this.resultTableDefinition.loading = false;
          this._toastr.error('Problême de communication', 'Erreur');
        }
      );
    },
    onShowDetails: (workcase : any) => {
      this.openWorkcaseDetails(workcase);
    },
  };

  constructor(
    private _renderer: Renderer2,
    private _apiEngine: ApiEngineServices,
    private _apiMflow: ApiMFlowService,
    private _parserFormatter: NgbDateParserFormatter,
    private _modalService: NgbModal,
    private _toastr: ToastrService,
    private _util: Utilities
  ) {}

  ngOnInit() {
    this.getCommercial();
  }

  /** onSelect on datePicker */
  onDateSelection(date: NgbDate) {
    let parsed = '';
    if (!this.fromDate && !this.toDate) {
      this.fromDate = date;
    } else if (this.fromDate && !this.toDate && date.after(this.fromDate)) {
      this.toDate = date;
      this.input.close();
    } else {
      this.toDate = null;
      this.fromDate = date;
    }
    if (this.fromDate) {
      parsed += this._parserFormatter.format(this.fromDate);
    }
    if (this.toDate) {
      parsed += ' - ' + this._parserFormatter.format(this.toDate);
    }
    this._renderer.setProperty(
      this.myRangeInput.nativeElement,
      'value',
      parsed
    );

    this.periode = parsed;
  }

  /** reset searchCriteria form to default values */
  resetSearch() {
    this.idDossier= '';
    this.etatWorkcase = '4';
    this.periode = null;
    this.variablesCriteria = {
      idDossier: '',
      compteClient: '',
      raisonSocial: '',
      commercial: '',
      typeCourrier: '',
    };
    this.searchResult = [];
    this.resultTableDefinition.data = [];
    this.resultTableDefinition.startIndex = 0;
    this.resultTableDefinition.lastIndex = 5;
  }

  /** search task with by searchCriteria */
  search() {
    this.resultTableDefinition.loadItem();
  }

  /** open workcase details */
  openWorkcaseDetails(workcase? : any) {
    this.modalRef = this._modalService.open(DetailsWorkcaseComponent, {
      centered: true,
      backdrop: 'static',
      size: 'lg',
      windowClass: 'ping-box',
      scrollable: false,
    });
    this.modalRef.componentInstance.workcase = workcase;

    this.modalRef.result.then(
      (result : any) => {
        // nothing
      },
      (dismiss : any) => {
        // nothing
      }
    );
  }

  /** Get commercial list */
  getCommercial(): void {
    const params = {
      user: '1',
      isSimpleLoading: true,
      data: {},
    };
    //
    this._apiMflow.getCommercialList(params).subscribe(
      (response) => {
        if (response && !response.hasError && !response.hasCustomError) {
          this.commercialList = response.items;
        } else {
          this._toastr.error(
            response.status ? response.status.message : '',
            "Erreur, veuillez contacter l'administrateur"
          );
        }
      },
      (error) => {
        this._toastr.error('Problême de communication', 'Erreur');
      }
    );
  }

  /** on insert id dossier clear and disable others inputs */
  onInsertIdDossier() {
    if(!this._util.isNullOrEmpty(this.idDossier)) {
      this.etatWorkcase = '';
      this.periode = null;
      this.variablesCriteria = {
        idDossier: '',
        compteClient: '',
        raisonSocial: '',
        commercial: '',
        typeCourrier: '',
      };
      this.resultTableDefinition.lastIndex = 1;
    }
  };
}
