import { Component, Inject } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { CommonUtilitiesService } from '../../services/common-utilities.service';
import { DtoServicesService } from '../../services/dto.service';
import { SecurityService } from '../../services/security.service';
import { ActivatedRoute } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import Swal from 'sweetalert2';
import { ApiMFlowService } from '../../services/rest-api.service';
@Component({
  selector: 'app-spe-deconnexion',
  templateUrl: './spe-deconnexion.component.html',
  styleUrls: ['./spe-deconnexion.component.scss']
})
export class SpeDeconnexionComponent {

  public $item: any; // Représente les données reçues du parent

  constructor(
    private commonUtilities: CommonUtilitiesService,
    private dto: DtoServicesService,
    private toastr: ToastrService,
    private modalService: NgbModal,
    private security: SecurityService,
    private activatedRoute: ActivatedRoute,
    private apiMflow : ApiMFlowService
  ) {}

  ngOnInit(): void {
    // Récupérer les données du parent (via l'injection de données ou via le service)
    // Remplacer la logique d'initialisation AngularJS par les équivalents modernes ici si nécessaire.
  }

  cancel(): void {
    // Logic for closing modal
    this.modalService.dismissAll();
  }

  submit($item: any): void {
    Swal.fire({
      title: 'Confirmation',
      text: `Vous êtes sur le point de déconnecter le compte du client ${this.$item.variables.loginClient}`,
      icon: 'info',
      showCancelButton: true,
      confirmButtonText: 'Oui',
      cancelButtonText: 'Non',
      allowOutsideClick: false
    }).then((result) => {
      if (result.isConfirmed) {
        const params: any = {
          data: {
            userName: this.$item.variables.loginClient,
            typeAccount: 'POSTPAID'
          }
        };

        this.apiMflow.deconnectCompte(params).subscribe(
          (response :any) => {
            if (!response.hasError) {
              Swal.fire({
                title: 'Information',
                text: `Le compte du client ${this.$item.variables.loginClient} a été déconnecté.`,
                icon: 'info',
                confirmButtonText: 'OK',
                allowOutsideClick: false
              }).then(() => {
                this.modalService.dismissAll();
              });
            } else {
              Swal.fire({
                title: 'Information',
                text: 'Échec de la déconnexion du compte!',
                icon: 'warning',
                confirmButtonText: 'OK',
                allowOutsideClick: false
              });
            }
          },
          (error:any) => {
            console.error('Error during disconnection', error);
          }
        );
      }
    });
  }

}
