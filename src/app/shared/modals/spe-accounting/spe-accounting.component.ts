
import { Component, OnInit, Inject } from '@angular/core';
import { CommonUtilitiesService } from '../../services/common-utilities.service';
import { DtoServicesService } from '../../services/dto.service';
import { ActivatedRoute } from '@angular/router';
import { SecurityService } from '../../services/security.service';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import swal from 'sweetalert2';
import { ApiMFlowService } from '../../services/rest-api.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-spe-accounting',
  templateUrl: './spe-accounting.component.html',
  styleUrls: ['./spe-accounting.component.scss']
})
export class SpeAccountingComponent implements OnInit {

  
  $item: any;  // received parent param
  qt: any;
  $name = "identite";
  $login = "login";
  $nd = "numAdsl";
  $debit = "debit";
  $formule = "formule";
  $advancedTable = {
    title: "",
    item: new DtoServicesService.TaskItem(),
    addItem: false,
    delete: false,
    search: true,
    unlock: false,
    modify: false,
    showDetails: false,
    action: false,
    detailsWorkcase: false,
    checkedItem: false,
    selectItem: false,
    takeAll: true,
    itemsPerPage: 10,
    startIndex: 1,
    lastIndex: 10,
    count: 0,
    number: true,
    info: null,
    error: null,
    dataSource: [],
    data: [],
    listItems: [],
    columns: [
      { value: 'ip_nas', isCriteria: true, valueShow: 'IP du NAS', showThisField: true, type: 'text', isHref: false },
      { value: 'login', isCriteria: true, valueShow: 'Login', showThisField: true, type: 'text', isHref: false },
      { value: 'debut_session', isCriteria: true, valueShow: 'Debut session', showThisField: true, type: 'text', isHref: false },
      { value: 'fin_session', isCriteria: true, valueShow: 'Fin session', showThisField: true, type: 'text', isHref: false },
      { value: 'temps_session', isCriteria: true, valueShow: 'Temps session', showThisField: true, type: 'text', isHref: false },
      { value: 'octets_entants', isCriteria: true, valueShow: 'Octet Entrant', showThisField: true, type: 'text', isHref: false },
      { value: 'octets_sortants', isCriteria: true, valueShow: 'Octet Sortant', showThisField: true, type: 'text', isHref: false },
      { value: 'adresse_ip', isCriteria: true, valueShow: 'Adresse IP', showThisField: true, type: 'text', isHref: false },
      { value: 'nas_port_id', isCriteria: true, valueShow: 'Nas Port ID', showThisField: true, type: 'text', isHref: false },
      { value: 'callingStationId', isCriteria: true, valueShow: 'Call Station ID', showThisField: true, type: 'text', isHref: false }
    ],
    loadItems: () => {
      if (this.$item.dateDebut && this.$item.dateDebut.length === 10) {
        if (this.$item.dateFin && this.$item.dateFin.length === 10) {
          this.loadInfoAccounting();
        }
      }
    }
  };

  constructor(
    private commonUtilities: CommonUtilitiesService,
    private dto: DtoServicesService,
    private activatedRoute: ActivatedRoute,
    private security: SecurityService,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private dialogRef: MatDialogRef<SpeAccountingComponent>,
    private apiMflow:ApiMFlowService
  ) { }

  ngOnInit(): void {
    this.$item = this.data;  // received parent param
  }

  cancel(): void {
    this.dialogRef.close('canceled');
  }

  // Close modal by Idle timeout
  closeModalByIdleTimeout(): void {
    this.dialogRef.close('canceled');
  }

  loadInfoAccounting(): void {
    const params = {
      type: "ADSL",
      typeAccount: "POSTPAID",
      dateDebut: this.$item.dateDebut,
      dateFin: this.$item.dateFin,
      data: {
        username: this.$item.variables.loginClient
      }
    };

    this.apiMflow.getHistoryConnexion({ request: params }).subscribe((response :any) => {
      if (response) {
        if (this.commonUtilities.transResponse(response)) {
          this.qt = response.items;
          this.$advancedTable.count = response.count;
          this.$advancedTable.dataSource = this.qt; 
        } else {
          Swal.fire({
            title: 'Information',
            text: "Echec Information ADSL",
            icon: 'info',
            showCancelButton: true,
            confirmButtonText: 'Oui',
            cancelButtonText: 'Non',
            allowOutsideClick: false,
          });
        }
      }
    }, (error :any)=> {
      console.error(error);
    });
  }

  onChangeDateDebut(value: string): void {
    if (this.commonUtilities.isNullOrEmptyValue(value)) {
      if (this.commonUtilities.isNullOrEmptyValue(this.$item.dateFin)) {
        this.loadInfoAccounting();
      }
    }
  }

  onChangeDateFin(value: string): void {
    if (this.commonUtilities.isNullOrEmptyValue(this.$item.dateDebut)) {
      if (this.commonUtilities.isNullOrEmptyValue(value)) {
        this.loadInfoAccounting();
      }
    }
  }

  submit(): void {
    this.dialogRef.close();
  }

}
