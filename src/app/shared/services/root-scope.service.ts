import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class RootScopeService {
  broadcast(arg0: string, param: string | undefined) {
    throw new Error('Method not implemented.');
  }
  on(arg0: string, arg1: (data: any) => void) {
    throw new Error('Method not implemented.');
  }

  constructor() { }
}
