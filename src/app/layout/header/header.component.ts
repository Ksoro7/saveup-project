import { AfterViewInit, Component, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { NgbModal, NgbNav } from '@ng-bootstrap/ng-bootstrap';
import { ToastrService } from 'ngx-toastr';
import { PROCESS_CONFIG, TypeCommande } from 'src/app/shared/app-config';
import { RequestBase } from 'src/app/shared/app-models';
import { CreateWorkcaseActivationComponent } from 'src/app/shared/modals/create-workcase-activation/create-workcase-activation.component';
import { CreateWorkcasePortabiliteB2bComponent } from 'src/app/shared/modals/create-workcase-portabilite-b2b/create-workcase-portabilite-b2b.component';
import { StorageService } from 'src/app/shared/services/storage.service';
import Swal from 'sweetalert2';
import { CreatePriseInteretComponent } from '../../shared/modals/create-prise-interet/create-prise-interet.component';
import { CreateWorkcaseCourrierComponent } from '../../shared/modals/create-workcase-courrier/create-workcase-courrier.component';
import { CreateWorkcaseIntegrationComponent } from '../../shared/modals/create-workcase-integration/create-workcase-integration.component';
import { CreateWorkcaseMnemoniqueComponent } from '../../shared/modals/create-workcase-mnemonique/create-workcase-mnemonique.component';
import { CreateWorkcasePortabiliteB2cComponent } from '../../shared/modals/create-workcase-portabilite-b2c/create-workcase-portabilite-b2c.component';
import {
  ApiEngineServices,
  ApiMFlowService,
} from '../../shared/services/rest-api.service';
import { HeaderCounterService } from '../../shared/services/header-counter.service';
import { Utilities } from '../../shared/services/utilities.service';
import { InformationSimComponent } from '../../shared/modals/information-sim/information-sim.component';
import { CreateWorkcaseChangeFormuleComponent } from '../../shared/modals/create-workcase-change-formule/create-workcase-change-formule.component';
import { CreateWorkcaseMfczebraComponent } from '../../shared/modals/create-workcase-mfczebra/create-workcase-mfczebra.component';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
})
export class HeaderComponent implements OnInit, AfterViewInit {
  @ViewChild(NgbNav, { static: true }) ngbNav!: NgbNav;

  appname = PROCESS_CONFIG.appname;
  username: string = '';
  isInitiator: boolean = false;
  nbreNumero: any = 'n/a';

  countMyTask: number = 0;
  countTaskOffer: number = 0;

  modalRef: any;

  isCreatingWorkcase: boolean = false;

  constructor(
    public _router: Router,
    public _route: ActivatedRoute,
    public _apiEngine: ApiEngineServices,
    public _apiMFlow: ApiMFlowService,
    public _toastr: ToastrService,
    private _modalService: NgbModal,
    private _storageService: StorageService,
    public _headerCounter: HeaderCounterService,
    public _util: Utilities
  ) {
    const currentActor = this._storageService.getCurrentActor();
    this.username = this._util.splitName(currentActor?.actor?.nom);
    this.isInitiator = currentActor?.accessFct['Role_ME_Initiateur'];
  }

  ngOnInit(): void {
    this._route?.firstChild?.url.subscribe((url) => {
      const urlPath = url[url.length - 1]?.path;
      this.ngbNav.select(urlPath);
    });

    // Recup nombre tâches
    this._headerCounter.nbMyTask.subscribe((nbmt) => {
      this.countMyTask = nbmt;
    });
    this._headerCounter.nbTaskOffers.subscribe((nbto) => {
      this.countTaskOffer = nbto;
    });
    this._headerCounter.countNumeroDisponible.subscribe((nbNum) => {
      this.nbreNumero = nbNum;
    });
  }

  ngAfterViewInit() {}

  /** User logout */
  logout() {
    this._storageService.removeCurrentActor();
    this._router.navigate(['auth']);
  }

  /** return to portal */
  goToPortal(): void {
    window.location.href = 'http://wf/portail/manager/procedure/list';
  }

  /** Create workcase in workflow */
  createWorkcaseInWorkflow(type: string): Promise<any> {
    return new Promise((resolve, reject) => {
      this.isCreatingWorkcase = true;
      const params = new RequestBase(
        1,
        8,
        false,
        'NONE',
        'DESC',
        false,
        '',
        '',
        true
      ).object();
      params.taskItem = new Object();
      params.taskItem.variables = { typeCommande: type };

      // call service
      this._apiEngine.createWorkcase(params).subscribe(
        (response) => {
          if (response && !response.hasError && !response.hasCustomError) {
            const idDossier = response.item.key;
            const idTask = response.item.valeur;
            resolve([idDossier, idTask]);
          } else {
            this._toastr.error(
              response.message ? response.message : '',
              'Erreur de génération du dossier workflow !'
            );
          }
          this.isCreatingWorkcase = false;
        },
        (error) => {
          this.isCreatingWorkcase = false;
          this._toastr.error(error + 'Problême de communication');
        }
      );
    });
  }
  /** # CREATE WORKCASE ZONE ## ### ### */

  /** create workcase activation */
  createWorkcaseActivation(): void {
    Swal.fire({
      title: 'Information',
      html: "Vous êtes sur le point de créer un nouveau dossier <span class='text-primary'>d'activation</span>, voulez vous continuez ?",
      icon: 'info',
      showCancelButton: true,
      reverseButtons: true,
      confirmButtonColor: '#f16e00',
      confirmButtonText: 'Continuer&nbsp;<i class="fas fa-arrow-right"></i>',
      cancelButtonText: 'Annuler',
    }).then((choice) => {
      if (choice.value) {
        // create workcase
        this.createWorkcaseInWorkflow(TypeCommande.ACTIVATION).then(
          ([idDossier, idTache]) => {
            //
            const modalRef = this._modalService.open(
              CreateWorkcaseActivationComponent,
              {
                centered: true,
                backdrop: 'static',
                size: 'lg',
                scrollable: false,
              }
            );
            modalRef.componentInstance.title = 'Nouvelle activation';
            modalRef.componentInstance.idDossier = idDossier;
            modalRef.componentInstance.idTache = idTache;
            modalRef.result.then(
              (result) => {},
              (dismiss) => {}
            );
          }
        );
      }
    });
  }

  /** create workcase Mnemonique */
  createWorkcaseMnemonique(): void {
    Swal.fire({
      title: 'Information',
      html: "Vous êtes sur le point de créer un nouveau dossier pour l'action <span class='text-primary'>Mnemonique</span>, voulez vous continuez ?",
      icon: 'info',
      showCancelButton: true,
      reverseButtons: true,
      confirmButtonColor: '#f16e00',
      confirmButtonText: 'Continuer&nbsp;<i class="fas fa-arrow-right"></i>',
      cancelButtonText: 'Annuler',
    }).then((choice) => {
      if (choice.value) {
        // create workcase
        this.createWorkcaseInWorkflow(TypeCommande.ACTIVATION).then(
          ([idDossier, idTache]) => {
            //
            const modalRef = this._modalService.open(
              CreateWorkcaseMnemoniqueComponent,
              {
                centered: true,
                backdrop: 'static',
                size: 'lg',
                windowClass: 'ping-box',
                scrollable: false,
              }
            );

            modalRef.componentInstance.title = 'Activation ‐ Numéro Mnémonique';
            modalRef.componentInstance.idDossier = idDossier;
            modalRef.componentInstance.idTache = idTache;
            modalRef.result.then(
              (result) => {},
              (dismiss) => {}
            );
          }
        );
      }
    });
  }

  /** create workcase integration */
  createWorkcaseIntegration(): void {
    Swal.fire({
      title: 'Information',
      html: "Vous êtes sur le point de créer un nouveau dossier <span class='text-primary'>d'intégration</span>, voulez vous continuez ?",
      icon: 'info',
      showCancelButton: true,
      reverseButtons: true,
      confirmButtonColor: '#f16e00',
      confirmButtonText: 'Continuer&nbsp;<i class="fas fa-arrow-right"></i>',
      cancelButtonText: 'Annuler',
    }).then((choice) => {
      if (choice.value) {
        // create workcase
        this.createWorkcaseInWorkflow(TypeCommande.INTEGRATION).then(
          ([idDossier, idTache]) => {
            //
            const modalRef = this._modalService.open(
              CreateWorkcaseIntegrationComponent,
              {
                centered: true,
                backdrop: 'static',
                size: 'lg',
                windowClass: 'ping-box',
                scrollable: false,
              }
            );
            modalRef.componentInstance.title = 'Nouvelle intégration flotte';
            modalRef.componentInstance.idDossier = idDossier;
            modalRef.componentInstance.idTache = idTache;
            modalRef.result.then(
              (result) => {},
              (dismiss) => {}
            );
          }
        );
      }
    });
  }

  /** create workcase integration */
  createWorkcaseChangeFormule(): void {
    Swal.fire({
      title: 'Information',
      html: "Vous êtes sur le point de créer un nouveau dossier pour <span class='text-primary'>le changement de formule</span>, voulez vous continuez ?",
      icon: 'info',
      showCancelButton: true,
      reverseButtons: true,
      confirmButtonColor: '#f16e00',
      confirmButtonText: 'Continuer&nbsp;<i class="fas fa-arrow-right"></i>',
      cancelButtonText: 'Annuler',
    }).then((choice) => {
      if (choice.value) {
        // create workcase
        this.createWorkcaseInWorkflow(TypeCommande.INTEGRATION).then(
          ([idDossier, idTache]) => {
            //
            const modalRef = this._modalService.open(
              CreateWorkcaseChangeFormuleComponent,
              {
                centered: true,
                backdrop: 'static',
                size: 'lg',
                windowClass: 'ping-box',
                scrollable: false,
              }
            );
            modalRef.componentInstance.title = 'Changement de formule';
            modalRef.componentInstance.idDossier = idDossier;
            modalRef.componentInstance.idTache = idTache;
            modalRef.result.then(
              (result) => {},
              (dismiss) => {}
            );
          }
        );
      }
    });
  }

  /** create workcase courrier */
  createWorkcaseCourrier(): void {
    const modalRef = this._modalService.open(CreateWorkcaseCourrierComponent, {
      centered: true,
      backdrop: 'static',
      size: 'lg',
      windowClass: 'ping-box',
      scrollable: false,
    });
    modalRef.result.then(
      (result) => {},
      (dismiss) => {}
    );
  }

  /** create workcase mfc zebra */
  createWorkcaseMFCZebra(): void {
    Swal.fire({
      title: 'Information',
      html: "Vous êtes sur le point de créer un nouveau dossier de <span class='text-primary'>MFC Zebra</span>, voulez vous continuez ?",
      icon: 'info',
      showCancelButton: true,
      reverseButtons: true,
      confirmButtonColor: '#f16e00',
      confirmButtonText: 'Continuer&nbsp;<i class="fas fa-arrow-right"></i>',
      cancelButtonText: 'Annuler',
    }).then((choice) => {
      if (choice.value) {
        // create workcase
        this.createWorkcaseInWorkflow(TypeCommande.MFC).then(
          ([idDossier, idTache]) => {
            //
            const modalRef = this._modalService.open(
              CreateWorkcaseMfczebraComponent,
              {
                centered: true,
                backdrop: 'static',
                size: 'lg',
                windowClass: 'ping-box',
                scrollable: false,
              }
            );
            modalRef.componentInstance.title = 'MFC Zebra - Nouvelle demande';
            modalRef.componentInstance.idDossier = idDossier;
            modalRef.componentInstance.idTache = idTache;
            modalRef.result.then(
              (result) => {},
              (dismiss) => {}
            );
          }
        );
      }
    });
  }

  /** create workcase portabilité B2B */
  createWorkcasePortabiliteB2B(): void {
    Swal.fire({
      title: 'Information',
      html: "Vous êtes sur le point de créer un nouveau dossier de <span class='text-primary'>portabilité B2B</span>, voulez vous continuez ?",
      icon: 'info',
      showCancelButton: true,
      reverseButtons: true,
      confirmButtonColor: '#f16e00',
      confirmButtonText: 'Continuer&nbsp;<i class="fas fa-arrow-right"></i>',
      cancelButtonText: 'Annuler',
    }).then((choice) => {
      if (choice.value) {
        // create workcase
        this.createWorkcaseInWorkflow(TypeCommande.PORTABILITE_B2B).then(
          ([idDossier, idTache]) => {
            //
            const modalRef = this._modalService.open(
              CreateWorkcasePortabiliteB2bComponent,
              {
                centered: true,
                backdrop: 'static',
                size: 'lg',
                windowClass: 'ping-box',
                scrollable: false,
              }
            );
            modalRef.componentInstance.title = 'Nouvelle portabilité B2B';
            modalRef.componentInstance.idDossier = idDossier;
            modalRef.componentInstance.idTache = idTache;
            modalRef.result.then(
              (result) => {},
              (dismiss) => {}
            );
          }
        );
      }
    });
  }

  /** create workcase portabilité B2C */
  createWorkcasePortabiliteB2C(): void {
    Swal.fire({
      title: 'Information',
      html: "Vous êtes sur le point de créer un nouveau dossier de <span class='text-primary'>portabilité B2C</span>, voulez vous continuez ?",
      icon: 'info',
      showCancelButton: true,
      reverseButtons: true,
      confirmButtonColor: '#f16e00',
      confirmButtonText: 'Continuer&nbsp;<i class="fas fa-arrow-right"></i>',
      cancelButtonText: 'Annuler',
    }).then((choice) => {
      if (choice.value) {
        // create workcase
        this.createWorkcaseInWorkflow(TypeCommande.PORTABILITE_B2C).then(
          ([idDossier, idTache]) => {
            //
            const modalRef = this._modalService.open(
              CreateWorkcasePortabiliteB2cComponent,
              {
                centered: true,
                backdrop: 'static',
                size: 'lg',
                windowClass: 'ping-box',
                scrollable: false,
              }
            );
            modalRef.componentInstance.title = 'Nouvelle portabilité B2C';
            modalRef.componentInstance.idDossier = idDossier;
            modalRef.componentInstance.idTache = idTache;
            modalRef.result.then(
              (result) => {},
              (dismiss) => {}
            );
          }
        );
      }
    });
  }

  /** create workcase prise d'interêt */
  createWorkcasePriseInteret(): void {
    const modalRef = this._modalService.open(CreatePriseInteretComponent, {
      centered: true,
      backdrop: 'static',
      size: 'lg',
      windowClass: 'ping-box',
      scrollable: false,
    });
    modalRef.result.then(
      (result) => {},
      (dismiss) => {}
    );
  }

  /** open information SIM */
  openInformationSIM(): void {
    const modalRef = this._modalService.open(InformationSimComponent, {
      centered: true,
      backdrop: 'static',
      size: 'lg',
      windowClass: 'ping-box',
      scrollable: false,
    });
    modalRef.result.then(
      (result) => {},
      (dismiss) => {}
    );
  }

}
