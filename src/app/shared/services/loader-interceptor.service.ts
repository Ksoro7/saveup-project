/** 
 * NOT USED !!!!
 * 
 * HTTP INTERCEPTION FOR GLOBAL LOADER AND REQUEST BUILDER
 */

import {
  HttpErrorResponse,
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpRequest,
  HttpResponse,
} from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { Observable, throwError } from 'rxjs';
import { PROCESS_CONFIG } from '../app-config';
import { LoaderService } from '../services/loader.service';
import { StorageService } from './storage.service';

@Injectable()
export class LoaderInterceptor implements HttpInterceptor {
  // save list of request
  private requests: HttpRequest<any>[] = [];

  // element current actor data and process name
  private currentActor = this._storageService.getCurrentActor();
  private process = PROCESS_CONFIG.processName;

  constructor(
    private _toastr: ToastrService,
    private loaderService: LoaderService,
    private _storageService: StorageService
  ) {}

  intercept(
    req: HttpRequest<any>,
    next: HttpHandler
  ): Observable<HttpEvent<any>> {
    /** add element in request if methode POST and not FormData type */
    if (
      req.method.toLowerCase() === 'post' &&
      req.body instanceof FormData == false
    ) {
      req.body.process = this.process;
      req.body.session = this.currentActor ? this.currentActor.session : null;
    }

    this.requests.push(req);
    this.loaderService.isLoading.next(true);

    return new Observable((observer) => {
      const subscription = next.handle(req).subscribe(
        (event) => {
          if (event instanceof HttpResponse) {
            this.removeRequest(req);
            observer.next(event);
          }
        },
        (error) => {
          this.handleError(error);
          this.removeRequest(req);
          observer.error(error);
        },
        () => {
          this.removeRequest(req);
          observer.complete();
        }
      );
      // remove request from queue when cancelled
      return () => {
        this.removeRequest(req);
        subscription.unsubscribe();
      };
    });
  }

  /** remove request */
  removeRequest(req: HttpRequest<any>) {
    const i = this.requests.indexOf(req);
    if (i >= 0) {
      this.requests.splice(i, 1);
    }
    this.loaderService.isLoading.next(this.requests.length > 0);
  }

  /** Handle API Errors */
  handleError(error: HttpErrorResponse) {
    if (error.error instanceof ErrorEvent) {
    } else {
      switch (error.status) {
        case 401: //Unauthorized
          this._toastr.error('Veuillez vous reconnecter !', 'Session expirée');
          break;
        case 403: //forbidden
          this._toastr.error('Action non autorisée !', 'Non autorisé');
          break;
        default: // others error
          this._toastr.error('Problême de communication', 'Erreur');
      }
    }
  }
}
