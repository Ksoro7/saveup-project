import { AfterViewInit, Component, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { NgbModal, NgbNav } from '@ng-bootstrap/ng-bootstrap';
import { ToastrService } from 'ngx-toastr';
import { PROCESS_CONFIG, TypeCommande } from 'src/app/shared/app-config';
import { RequestBase } from 'src/app/shared/app-models';
import { verificationNdComponent } from 'src/app/shared/modals/verification-nd/verification-nd.component';
import { StorageService } from 'src/app/shared/services/storage.service';
import Swal from 'sweetalert2';
import {
  ApiEngineServices,
  ApiMFlowService,
} from '../../shared/services/rest-api.service';
import { HeaderCounterService } from '../../shared/services/header-counter.service';
import { Utilities } from '../../shared/services/utilities.service';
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
  _reassignTask:boolean=false;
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
    // console.log('pooky',currentActor);
    this.isInitiator = currentActor?.accessFct['Role_SAV_AFL_Initiateur'];
    this._reassignTask = currentActor?.accessFct["Role_SAV_AFL_Responsable_Zone"];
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
        // create workcase
            const modalRef = this._modalService.open(
              verificationNdComponent,
              {
                centered: true,
                backdrop: 'static',
                size: 'lg',
                scrollable: false,
              }
            );
      }
}
