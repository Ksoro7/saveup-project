import { Injectable } from '@angular/core';
import { CommonUtilitiesService } from './common-utilities.service';
import { DtoServicesService } from './dto.service';

@Injectable({
  providedIn: 'root',
})
export class SecurityService {
  private flag: boolean = false;

  constructor(
    private commonUtilities: CommonUtilitiesService,
    private moduleServiceWeb: DtoServicesService
  ) {}

  public GetCurrentState(): any | null {
    const $tate = window.localStorage.getItem('currentState');
    if (this.commonUtilities.isNullOrEmptyValue($tate)) {
      return null;
    }
    return JSON.parse($tate!);
  }

  public SetCurrentState($tate: any): void {
    if (!this.commonUtilities.isNullOrEmptyValue($tate)) {
      window.localStorage.setItem('currentState', JSON.stringify($tate));
    }
  }

  public GetCurrentViewMode(): any | null {
    const $viewMode = window.localStorage.getItem('currentViewMode');
    if (this.commonUtilities.isNullOrEmptyValue($viewMode)) {
      return null;
    }
    return JSON.parse($viewMode!);
  }

  public SetCurrentViewMode($viewMode: any): void {
    if (!this.commonUtilities.isNullOrEmptyValue($viewMode)) {
      window.localStorage.setItem('currentViewMode', JSON.stringify($viewMode));
    }
  }

  public GetCurrentActor(): any | null {
    const actor = window.sessionStorage.getItem('actor');
    if (this.commonUtilities.isNullOrEmptyValue(actor)) {
      return null;
    }
    return JSON.parse(actor!);
  }

  public SetCurrentActor(actor: any): void {
    if (!this.commonUtilities.isNullOrEmptyValue(actor)) {
      window.sessionStorage.setItem('actor', JSON.stringify(actor));
    }
  }

  public GetCurrentTaskOffer(): any | null {
    const taskOffer = window.sessionStorage.getItem('taskOffer');
    if (this.commonUtilities.isNullOrEmptyValue(taskOffer)) {
      return null;
    }
    return JSON.parse(taskOffer!);
  }

  public SetCurrentTaskOffer(taskOffer: any): void {
    if (!this.commonUtilities.isNullOrEmptyValue(taskOffer)) {
      window.sessionStorage.setItem('taskOffer', JSON.stringify(taskOffer));
    }
  }
}
