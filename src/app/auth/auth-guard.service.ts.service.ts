import { Injectable } from '@angular/core';
import { Router, CanActivate } from '@angular/router';
import { StorageService } from '../shared/services/storage.service';
import { Utilities } from '../shared/services/utilities.service';

@Injectable()
export class AuthGuardService implements CanActivate {
  constructor(
    public _storageService: StorageService,
    public _util: Utilities,
    public _router: Router
  ) {}
  canActivate(): boolean {
    if (this._util.isNullOrEmpty(this._storageService.getCurrentActor())) {
      this._router.navigate(['auth']);
      return false;
    }
    return true;
  }
}
