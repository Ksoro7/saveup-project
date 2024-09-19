import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class StorageService {

  constructor() { }

  /** Save current actor in session storage */
  saveCurrentActor(_actor: any): void {
    if (_actor) {
      window.sessionStorage.setItem('currentActor', JSON.stringify(_actor));
    }
  }

  /** Get current actor data saving in session storage */
  getCurrentActor(): any {
    const userData = window.sessionStorage.getItem('currentActor');
    return userData ? JSON.parse(userData) : null;
  }

  /** Get current actor data saving in session storage */
  removeCurrentActor(): void {
    window.sessionStorage.removeItem('currentActor');
  }

  /** Save current view mode in local storage */
  saveCurrentViewMode(_isClassicViewMode: any): void {
    if (_isClassicViewMode) {
      window.localStorage.setItem('viewModeClassic', JSON.stringify(_isClassicViewMode));
    }
  }

  /** Get current view mode saving in local storage */
  getCurrentViewMode(): any {
    const viewMode = window.localStorage.getItem('viewModeClassic');
    return viewMode ? JSON.parse(viewMode) : null;
  }

}
