import {
  HttpClient,
  HttpErrorResponse,
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpRequest,
} from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { environment } from '../../../environments/environment';
import { PROCESS_CONFIG } from '../app-config';
import { StorageService } from './storage.service';
import { Utilities } from './utilities.service';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';

/** Http Interceptor */
@Injectable()
export class HttpConfigInterceptor implements HttpInterceptor {
  constructor(
    private _storageService: StorageService,
    private _toastr: ToastrService,
    private _router: Router
  ) {}

  intercept(
    request: HttpRequest<any>,
    next: HttpHandler
  ): Observable<HttpEvent<any>> {
    // element current actor data and process name
    const currentActor = this._storageService.getCurrentActor();
    const process = PROCESS_CONFIG.processName;
    if (request.method.toLowerCase() === 'post') {
      request.body.process = process;
      request.body.session = currentActor ? currentActor.session : null;
    }

    return next.handle(request).pipe(
      catchError((error: HttpErrorResponse) => {
        this.handleError(error);
        return throwError(error);
      })
    );
  }

  private handleError(error: HttpErrorResponse) : any {
    if (error.error instanceof ErrorEvent) {
    } else {
      switch (error.status) {
        case 401: //Unauthorized
          this._toastr.error('Veuillez vous reconnecter', 'Session expirée !');
          this._router.navigate(['auth']);
          break;
        case 403: //forbidden
          this._toastr.error(
            "Veuillez contacter l'administrateur",
            'Action non autorisée !'
          );
          break;
        default:
          return throwError(() => new Error(error.error.message));
      }
    }
  }
}

/** **************************************************************
 *  ENGINE API SERVICES ******************************************
 * **************************************************************/

@Injectable({ providedIn: 'root' })
export class ApiEngineServices {
  urlApiEngine = environment.urlApiEngine;
  constructor(private _http: HttpClient) {}

  /** Connexion de l'utilisateur */
  public signInActor(data : any): Observable<any> {
    return this._http.post(
      this.urlApiEngine + '/workflowBackend/signInActor',
      data
    );
    // .pipe(catchError(handleError));
  }

 /** Modification connexion */
 public encryptPassword(data: any): Observable<any> {
  return this._http.post(
    this.urlApiEngine + '/workflowBackend/encryptPassword', data)
    // .pipe(catchError(handleError));
}



  /** Sign in actor prod */
  public signInActorProd(data : any): Observable<any> {
    return this._http.post(
      this.urlApiEngine + '/workflowBackend/signInActorProd',
      data
    );
    // .pipe(catchError(handleError));
  }

  /** Deconnexion de l'utilisateur */
  public logoutActor(data :any): Observable<any> {
    return this._http.post(
      this.urlApiEngine + '/workflowBackend/logoutActor',
      data
    );
    // .pipe(catchError(handleError));
  }

  /** Create new workcase */
  public createWorkcase(data : any): Observable<any> {
    return this._http.post(
      this.urlApiEngine + '/workflowBackend/createWorkcase',
      data
    );
    // .pipe(catchError(handleError));
  }

  /** Get workcase */
  public getWorkcase(data : any): Observable<any> {
    return this._http.post(
      this.urlApiEngine + '/workflowBackend/getWorkcase',
      data
    );
    // .pipe(catchError(handleError));
  }

  /** Get workcase comments */
  public getCommentaireDossier(data : any): Observable<any> {
    return this._http.post(
      this.urlApiEngine + '/workflowBackend/getCommentaireDossier',
      data
    );
    // .pipe(catchError(handleError));
  }

  /** Get workcase documents */
  public getDocumentDossier(data: any): Observable<any> {
    return this._http.post(
      this.urlApiEngine + '/workflowBackend/getDocumentDossier',
      data
    );
    // .pipe(catchError(handleError));
  }

  /** Unlock task */
  public unlockTask(data: any): Observable<any> {
    return this._http.post(
      this.urlApiEngine + '/workflowBackend/unlockTask',
      data
    );
    // .pipe(catchError(handleError));
  }

  /** Check task status */
  public checkTaskStatus(data: any): Observable<any> {
    return this._http.post(
      this.urlApiEngine + '/workflowBackend/checkTaskStatus',
      data
    );
    // .pipe(catchError(handleError));
  }

  /** Lock task */
  public lockTask(data: any): Observable<any> {
    return this._http.post(
      this.urlApiEngine + '/workflowBackend/lockTask',
      data
    );
    // .pipe(catchError(handleError));
  }

  /** Get task variables */
  public getTaskVariables(data: any): Observable<any> {
    return this._http.post(
      this.urlApiEngine + '/workflowBackend/getTaskVariables',
      data
    );
    // .pipe(catchError(handleError));
  }

  /** Save task */
  public saveTask(data: any): Observable<any> {
    return this._http.post(
      this.urlApiEngine + '/workflowBackend/saveTask',
      data
    );
    // .pipe(catchError(handleError));
  }

  /** Submit task */
  public submitTask(data: any): Observable<any> {
    return this._http.post(
      this.urlApiEngine + '/workflowBackend/submitTask',
      data
    );
    // .pipe(catchError(handleError));
  }

  /** Get workcase détails */
  public getWorkcaseDetails(data: any): Observable<any> {
    return this._http.post(
      this.urlApiEngine + '/workflowBackend/getWorkcaseDetails',
      data
    );
    // .pipe(catchError(handleError));
  }

  /** Get task item */
  public getAlarmTaskItem(data: any): Observable<any> {
    return this._http.post(
      this.urlApiEngine + '/workflowBackend/getAlarmTaskItem',
      data
    );
    // .pipe(catchError(handleError));
  }

  /** Get workcase variable */
  public getWorkcaseVariables(data : any): Observable<any> {
    return this._http.post(
      this.urlApiEngine + '/workflowBackend/getWorkcaseVariables',
      data
    );
    // .pipe(catchError(handleError));
  }

  /** Search workcase */
  public searchWorkcase(data: any): Observable<any> {
    return this._http.post(
      this.urlApiEngine + '/workflowBackend/searchWorkcase',
      data
    );
    // .pipe(catchError(handleError));
  }

  /** Get list actor by rôle */
  public getListActorByRole(data: any): Observable<any> {
    return this._http.post(
      this.urlApiEngine + '/workflowBackend/getListActorByRole',
      data
    );
    // .pipe(catchError(handleError));
  }

  /** Attache file to workcase */
  public attachFile(data: any): Observable<any> {
    return this._http.post(
      this.urlApiEngine + '/workflowBackend/attachFile',
      data
    );
    // .pipe(catchError(handleError));
  }

  /** Get task of group */
  public getTaskMyGoupLock(data: any): Observable<any> {
    return this._http.post(
      this.urlApiEngine + '/workflowBackend/getTaskMyGoupLock',
      data
    );
    // .pipe(catchError(handleError));
  }

  /** Get task saving by current actor */
  public getMyTaskLock(data: any): Observable<any> {
    return this._http.post(
      this.urlApiEngine + '/workflowBackend/getMyTaskLock',
      data
    );
    // .pipe(catchError(handleError));
  }

  /** Get task saving by any actor */
  public getMyTaskLockByActor(data: any): Observable<any> {
    return this._http.post(
      this.urlApiEngine + '/workflowBackend/getMyTaskLockByActor',
      data
    );
    // .pipe(catchError(handleError));
  }

  /** Get task available for current actor */
  public getMyTaskOffer(data: any): Observable<any> {
    return this._http.post(
      this.urlApiEngine + '/workflowBackend/getMyTaskOffer',
      data
    );
    // .pipe(catchError(handleError));
  }

  /** Reassign task to another actor */
  public reassignTask(data: any): Observable<any> {
    return this._http.post(
      this.urlApiEngine + '/workflowBackend/reassignTask',
      data
    );
    // .pipe(catchError(handleError));
  }
  public getReassingTaskItem(data: any): Observable<any> {
    return this._http.post(
      this.urlApiEngine + '/workflowBackend/getReassingTaskItem',
      data
    );
  }
  /** Get step */
  public getStep(data: any): Observable<any> {
    return this._http.post(
      this.urlApiEngine + '/workflowBackend/getStep',
      data
    );
    // .pipe(catchError(handleError));
  }

  /** Get role */
  public getRole(data: any): Observable<any> {
    return this._http.post(
      this.urlApiEngine + '/workflowBackend/getRole',
      data
    );
    // .pipe(catchError(handleError));
  }

  /** Count task saving by current actor */
  public getCountMyTaskLock(data: any): Observable<any> {
    return this._http.post(
      this.urlApiEngine + '/workflowBackend/getCountMyTaskLock',
      data
    );
    // .pipe(catchError(handleError));
  }

  /** Count task available for current actor */
  public getCountTaskOffer(data: any): Observable<any> {
    return this._http.post(
      this.urlApiEngine + '/workflowBackend/getCountTaskOffer',
      data
    );
    // .pipe(catchError(handleError));
  }

  /** Get task alive */
  public getTaskAlive(data: any): Observable<any> {
    return this._http.post(
      this.urlApiEngine + '/workflowBackend/getTaskAlive',
      data
    );
    // .pipe(catchError(handleError));
  }


}

/** **************************************************************
 *  DB RESSOURCES API SERVICES ***********************************
 * **************************************************************/

@Injectable({ providedIn: 'root' })
export class ApiMFlowService {
  urlApiMflow = environment.urlApiMflow;
  urlInfoClient = environment.urlInfoClient;
  urlInfoQualificatif=environment.urlInfoQualificatif;
  urlInfoTechniqueFTTH=environment.urlInfoTechniqueFTTH;
  urlInfoTechnique=environment.urlInfoTechnique;
  urlDercoServices=environment.urlDercoServices;
  urlApp=environment.urlApp;
  urlIflexServices=environment.urlIflexServices;
  urlTracking=environment.urlTracking;
  urlInternal=environment.urlInternal;
  urlAppReport=environment.urlAppReport;
  urlAppRadius=environment.urlAppRadius;
  urlguConnexionHistory=environment.urlguConnexionHistory;
  urlExternal=environment.urlExternal;

  constructor(private _http: HttpClient) {}

  /** Recupération des plans tarifaire */
  public getListPlanTarifaire(data: any): Observable<any> {
    return this._http.post(
      this.urlApiMflow + '/ressourceBscs/getListPlanTarifaire',
      data
    );
    // .pipe(catchError(handleError));
  }

  /** Recupération des formule par plans tarifaire  */
  public getListFormuleByPlanTarifaireCode(data: any): Observable<any> {
    return this._http.post(
      this.urlApiMflow + '/ressourceBscs/getListFormuleByPlanTarifaireCode',
      data
    );
    // .pipe(catchError(handleError));
  }

  /** Recupération des avantages par formule  */
  public getListServicesByFormuleCode(data: any): Observable<any> {
    return this._http.post(
      this.urlApiMflow + '/ressourceBscs/getListServicesByFormuleCode',
      data
    );
    // .pipe(catchError(handleError));
  }

  /** Recupération liste des commerciaux  */
  public getCommercialList(data: any): Observable<any> {
    return this._http.post(
      this.urlApiMflow + '/commercial/getByCriteria',
      data
    );
    // .pipe(catchError(handleError));
  }

  /** Recupération generate id compte  */
  public getCompteClient(data: any): Observable<any> {
    return this._http.post(
      this.urlApiMflow + '/sequenceValue/getCompteClient',
      data
    );
    // .pipe(catchError(handleError));
  }

  /** Create dossier in DB  */
  public createDossier(data: any): Observable<any> {
    return this._http.post(this.urlApiMflow + '/dossier/create', data);
    // .pipe(catchError(handleError));
  }

  /** get client in DB  */
  public getClient(data: any): Observable<any> {
    return this._http.post(this.urlApiMflow + '/client/getByCriteria', data);
    // .pipe(catchError(handleError));
  }

  /** Create client in DB  */
  public createClient(data: any): Observable<any> {
    return this._http.post(this.urlApiMflow + '/client/create', data);
    // .pipe(catchError(handleError));
  }

  /** Create numero mobile in database  */
  public createNumeroMobile(data: any): Observable<any> {
    return this._http.post(this.urlApiMflow + '/numeroMobile/create', data);
    // .pipe(catchError(handleError));
  }

  /** Get SIM for on IMSI List  */
  public getSimByListImsi(data: any): Observable<any> {
    return this._http.post(this.urlApiMflow + '/numeroMobile/getSimByListImsi', data);
    // .pipe(catchError(handleError));
  }

  /** Get SIM of workcase  */
  public getNumeroMobile(data: any): Observable<any> {
    return this._http.post(this.urlApiMflow + '/numeroMobile/getByCriteria', data);
    // .pipe(catchError(handleError));
  }

  /** Get SIM for on IMSI  */
  public getSingleSIM(data: any): Observable<any> {
    return this._http.post(this.urlApiMflow + '/numeroMobile/getSim', data);
    // .pipe(catchError(handleError));
  }

  /** Get SIM with specific IMSI and MSISDN  */
  public getSimByMsisdnAndImsi(data: any): Observable<any> {
    return this._http.post(this.urlApiMflow + '/numeroMobile/getSimByMsisdnAndImsi', data);
    // .pipe(catchError(handleError));
  }

  /** Remove SIM for IMSI  */
  public removeAssignedNumber(data: any): Observable<any> {
    return this._http.post(this.urlApiMflow + '/numeroMobile/removeAssignedNumber', data);
    // .pipe(catchError(handleError));
  }

  /** Get SIM for IMSI Plage  */
  public getPlageSIM(data: any): Observable<any> {
    return this._http.post(this.urlApiMflow + '/numeroMobile/getSimPlage', data);
    // .pipe(catchError(handleError));
  }

  /** Add numéro for migration  */
  public addNumeroForMigration(data: any): Observable<any> {
    return this._http.post(this.urlApiMflow + '/numeroMobile/AddNumeroForMigration', data);
    // .pipe(catchError(handleError));
  }

  /** Remove numéro for migration  */
  public deleteNumeroMigration(data: any): Observable<any> {
    return this._http.post(this.urlApiMflow + '/numeroMobile/delete', data);
    // .pipe(catchError(handleError));
  }

  /** Extraction numéro  */
  public extractNumeroMobile(data: any): Observable<any> {
    return this._http.post(this.urlApiMflow + '/numeroMobile/extract', data, {responseType: 'blob'});
    // .pipe(catchError(handleError));
  }

  /** Check if IMSI is valid   */
  public testSIM(data: any): Observable<any> {
    return this._http.post(this.urlApiMflow + '/numeroMobile/testSim', data);
    // .pipe(catchError(handleError));
  }

  /** Check if MSISDN is valid   */
  public testNumero(data: any): Observable<any> {
    return this._http.post(this.urlApiMflow + '/numeroMobile/testMsisdn', data);
    // .pipe(catchError(handleError));
  }

  /** Get SIM information  */
  public getInfosNumero(data: any): Observable<any> {
    return this._http.post(this.urlApiMflow + '/numeroMobile/getInfosNumero', data);
    // .pipe(catchError(handleError));
  }

  //Get INfoCLIENT
  public getInfoClient (data:any) :Observable<any>{
return this._http.post(this.urlInfoClient +'/workcase/generic',data )
  }

  /** Count available numero  */
  public countNumero(data: any): Observable<any> {
    return this._http.post(this.urlApiMflow + '/numeroMobile/getNumberDispoCount', data);
    // .pipe(catchError(handleError));
  }

  /** Insert plage SIM for job  */
  public createRangeSim(data: any): Observable<any> {
    return this._http.post(this.urlApiMflow + '/jobsTb/createRangeSim', data);
    // .pipe(catchError(handleError));
  }

  /** Get state of job range SIM  */
  public getStateJobRangeSIM(data: any): Observable<any> {
    return this._http.post(this.urlApiMflow + '/jobsTb/getPercentJobByIdWorkcase', data);
    // .pipe(catchError(handleError));
  }

//infoQualificatif
public getparamQualificatif(data:any) : Observable<any>{
  return this._http.get(this.urlInfoQualificatif +'/paramQualificatif',data)
}

//getInfoTechniqueFTTH: 
public getInfoTechniqueFTTH(data:any) : Observable<any> {
  return this._http.post(this.urlInfoTechniqueFTTH + '/client/getTransDistribByCriterias',data)
}

//infoTechniqueGAIA
public getInfoTechniqueGAIA(data:any) :Observable<any>
{
  return this._http.post(this.urlInfoTechnique + '/services/infoTechniqueGAIA',data)
}


//listQualificatif2ByTechno

public getlistQualificatif2ByTechno(data:any):Observable<any>{
  return this._http.post(this.urlInfoQualificatif +'/paramAssignation/listByWorkflow',data)
}

//createSignalisation
public createSignalisation(data:any):Observable<any>{
  return this._http.post(this.urlDercoServices +'/signalisation/create',data)
}

//createWorkcaseForSAV
public createWorkcaseForSAV(data:any):Observable<any>{
  return this._http.post(this.urlApp +'/workflowBackend/createWorkcaseForSAV',data)
}

//infoNa
public infoNa(data:any) :Observable<any>{
  return this._http.post(this.urlInfoTechnique +'/services/infoNa',data)
}
//saveTask
public createMobileOt(data:any):Observable<any>{
  return this._http.post(this.urlIflexServices + '/generic/createMobileOt',data)
}

//listCausesSpecifiques
public listCausesSpecifiques(data:any):Observable<any>{
return this._http.post(this.urlInfoTechnique + '/paramCauseSpecific/listByWorkflow',data)
}

//listCausesGles2
public listCausesGles2(data:any):Observable<any>{
  return this._http.post(this.urlInfoQualificatif +'/paramCauseGeneral/getbycorbeille',data)
}

//updateTracking
public updateTracking(data:any):Observable<any>{
  return this._http.post(this.urlTracking +'/demande/update',data)
}
//putOtRedis
public putOtRedis(data:any):Observable<any>{
  return this._http.post(this.urlInternal +'/generic/putOtRedis',data)
}
//updateGestionRdv
public updateGestionRdv(data:any):Observable<any>{
  return this._http.post(this.urlInternal+'/generic/updateGestionRdv',data)
}
// printFicheMaintenanceSAVOT
public  printFicheMaintenanceSAVOT(data:any):Observable<any>{
  return this._http.post(this.urlAppReport+'/report/printFicheMaintenanceSAVOT',data)
}
//printFicheInterventionFtth
public printFicheInterventionFtth(data:any):Observable<any>{
  return this._http.post(this.urlAppReport+'/report/printFicheInterventionFtth',data)
}
//reguralisation
public reguralisation(data:any):Observable<any>{
  return this._http.post(this.urlAppRadius +'/radius/reguralisation',data)
}
//deconnectCompte
public deconnectCompte(data:any):Observable<any>{
  return this._http.post(this.urlAppRadius +'/radius/deconnectCompte',data)
}
//getHistoryConnexion
public getHistoryConnexion(data:any):Observable<any>{
  return this._http.post(this.urlguConnexionHistory +'/connectorSI/getHistoryConnexion',data)
}
//generic
public generic (data:any):Observable<any>{
  return this._http.post(this.urlExternal +'/services/generic',data)
}
//searchBscs
public searchBscs (data:any):Observable<any>{
  return this._http.post(this.urlExternal +'/services/searchBscs',data)
}
//infoTechniqueDistribution
public infoTechniqueDistribution(data:any):Observable<any>{
  return this._http.post(this.urlInfoTechnique +'/services/infoTechniqueDistribution',data)
}
//infoTechniqueTransport
public infoTechniqueTransport(data:any):Observable<any>{
  return this._http.post(this.urlInfoTechnique +'/services/infoTechniqueDistribution',data)
}

//updatePassword
public updatePassword (data:any) :Observable<any> {
  return this._http.post(this.urlAppRadius +'/radius/updatePassword',data)
}
//generic
public generic1 (data:any):Observable<any>{
  return this._http.post(this.urlInfoClient + '/workcase/generic',data)
}
//getSignalisation
public getSignalisation(data:any):Observable<any>{
  return this._http.post(this.urlDercoServices + '/signalisation/getByCriteria',data)
}
//getDerco
public getDerco(data:any):Observable<any>{
  return this._http.post(this.urlDercoServices + '/derco/getByCriteria',data)
}
//dercoHistory
public dercoHistory(data:any):Observable<any>{
  return this._http.post(this.urlDercoServices + '/history/getByCriteria',data)
}
//clientGetByCriteria
public clientGetByCriteria(data:any):Observable<any>{
  return this._http.post(this.urlDercoServices + '/client/getByCriteria',data)
}
//getEquipement
public getEquipement(data:any):Observable<any>{
  return this._http.post(this.urlDercoServices + '/equipement/getByCriteria',data)
}
//generateOrUpdateWorkcase
public generateOrUpdateWorkcase(data:any):Observable<any>{
  return this._http.post(this.urlInternal + '/generic/createWorkcase',data)
}
}
