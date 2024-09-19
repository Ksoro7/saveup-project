import { Component, Input, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { ToastrService } from 'ngx-toastr';
import Swal from 'sweetalert2';
import { Utilities } from '../../services/utilities.service';

@Component({
  selector: 'app-attribution-ressource',
  templateUrl: './attribution-ressource.component.html',
  styleUrls: ['./attribution-ressource.component.scss'],
})
export class AttributionRessourceComponent implements OnInit {
  @Input() idBDRessource: string = '';
  @Input() rscOptiquePB: string = '';
  @Input() rscOptiquePB2: string = '';
  @Input() isMutation: Boolean = false;

  isLoadingAttribuate: boolean = false;
  formValidators: boolean = false;

  selectedPBRef: string = '';
  ressourcesList: any = [];
  rscSeleted: any = null;
  mutationForm: FormGroup;

  constructor(
    private _toastr: ToastrService,
    public _activeModal: NgbActiveModal,
    private _util: Utilities
  ) {
    this.mutationForm = new FormGroup({
      newStateOldRessource: new FormControl(''),
    });
  }

  /** Definition table des ressources  */
  ressourceTableDefinition = {
    actionZone: false,
    actionZoneLibelle: 'Attribuer cette ressource',
    actionZoneIcon: 'far fa-hand-paper',
    actionZoneFloat: false,
    callToActionText: 'Selectionnez une ressource à attribuer au client',
    tableSize: 'md',
    refreshButton: false,
    activePagination: false,
    selectedItem: true,
    hideId: true,
    itemsPerPage: 10,
    startIndex: 0,
    lastIndex: 10,
    count: 0,
    loading: false,
    takeAll: true,
    data: [] as any,
    columnsDef: [
      {
        libelle: 'Port',
        key: 'ports',
        type: 'text',
        depth: 0,
        isHref: false,
      },
      {
        libelle: 'SRO',
        key: 'cluster',
        type: 'text',
        depth: 0,
        isHref: false,
      },
      {
        libelle: 'PB',
        key: 'pbNom',
        type: 'text',
        depth: 0,
        isHref: false,
      },

      {
        libelle: 'PB Coupleur',
        key: 'pbCoupleur',
        type: 'text',
        depth: 0,
        isHref: false,
      },
      {
        libelle: 'Sortie coupleur',
        key: 'sortieCoupleur',
        type: 'text',
        depth: 0,
        isHref: false,
      },
      {
        libelle: 'Couleur',
        key: 'sortieCoupleurLibelle',
        type: 'text',
        depth: 0,
        isHref: false,
      },
    ],
    itemPerPageParam: [
      { libelle: '10 tâches par page', value: 10 },
      { libelle: '20 tâches par page', value: 20 },
      { libelle: '40 tâches par page', value: 40 },
    ],
    loadItem: (rscPB: string) => {
      this.ressourceTableDefinition.loading = true;
      // build datat
      const data = {
        user: '1',
        data: {
          paramEtatLibelle: 'DISPONIBLE',
          cluster: rscPB.split('/')[0],
          pbNom: rscPB.split('/')[1],
        },
      };

      // call service
      /*
      this._apiDbRessources.getDisruptiveDistributionByCriteria(data).subscribe(
        (res) => {
          if (res && !res.hasError && !res.hasCustomError) {
            this.ressourceTableDefinition.loading = false;
            this.ressourcesList = res.items ? res.items : [];
            this.ressourceTableDefinition.count = res.count ? res.count : 0;
          } else {
            this._toastr.error(
              res.status ? res.status.message : '',
              "Erreur, veuillez contacter l'administrateur"
            );
          }
        },
        (err) => {
          this.ressourceTableDefinition.loading = false;
          this._toastr.error('Problême de communication', 'Erreur');
        }
      );*/
    },
    onShowDetails: (item : any) => {
    },
  };

  /**  */
  ngOnInit(): void {
    if (this.isMutation) {
      this.mutationForm
        .get('newStateOldRessource')
        ?.setValidators(Validators.required);
      this.mutationForm.get('newStateOldRessource')?.updateValueAndValidity();
    }

    this.selectedPBRef = this.rscOptiquePB;
    this.ressourceTableDefinition.loadItem(this.selectedPBRef);
  }

  /** Handle select rscOptiquePB */
  changeRscRef(value : any): void {
    this.ressourcesList = [];
    this.ressourceTableDefinition.loadItem(value);
    this.rscSeleted = null;
    this.mutationForm.reset({ newStateOldRessource: '' });
  }

  /** Handle selection de la ressource */
  selectRsce(event : any) {
    this.rscSeleted = event;
  }

  /** Handle attribution ressource */
  attribute() {
    // if (this.mutationForm.invalid) {
    //   this.formValidators = true;
    //   return;
    // }
    // if (this._util.isNullOrEmptyValue(this.rscSeleted)) {
    //   return;
    // }

    Swal.fire({
      title: 'Confirmation',
      text: `Attribuer la ressource selectionnée au client ?`,
      icon: 'info',
      showCancelButton: true,
      confirmButtonColor: '#f16e00',
      confirmButtonText: 'Oui',
      cancelButtonText: 'Non',
    }).then((choice) => {
      if (choice.value) {
      this.isLoadingAttribuate = true;
      // build datat
      const data = {
        user: '1',
        ressourceModel: {
          client: this.idBDRessource,
          idDistrib: this.rscSeleted.id.toString(),
          newEtatRessource: this.mutationForm.get('newStateOldRessource')
            ?.value,
        },
      };

      if (!this.isMutation) {
        // call service for attribuate ressources
        /*
        this._apiDbRessources.doAttributionDisruptive(data).subscribe(
          (res) => {
            if (res && !res.hasError && !res.hasCustomError) {
              this.isLoadingAttribuate = false;
              const port = res.items ? res.items[0].objectName : [];
              this._toastr.success('ressource attribuée avec succès !');
              this._activeModal.close(port);
            } else {
              this._toastr.error(
                res.status ? res.status.message : '',
                "Erreur, veuillez contacter l'administrateur"
              );
            }
          },
          (err) => {
            this.isLoadingAttribuate = false;
            this._toastr.error('Problême de communication', 'Erreur');
          }
        );*/
      } else {
        // call service for mutation de ressources
        /*
        this._apiDbRessources.doAttributionDisruptive(data).subscribe(
          (res) => {
            if (res && !res.hasError && !res.hasCustomError) {
              this.isLoadingAttribuate = false;
              const port = res.items ? res.items[0].objectName : [];
              this._toastr.success('nouvelle ressource avec succès !');
              this._activeModal.close(port);
            } else {
              this._toastr.error(
                res.status ? res.status.message : '',
                "Erreur, veuillez contacter l'administrateur"
              );
            }
          },
          (err) => {
            this.isLoadingAttribuate = false;
            this._toastr.error('Problême de communication', 'Erreur');
          }
        );*/
      }
    } else if (choice.dismiss === Swal.DismissReason.cancel) {
      
    }
    });
  }
}
