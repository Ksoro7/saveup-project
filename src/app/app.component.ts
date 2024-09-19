import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { LoaderService } from './shared/services/loader.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent {
  httpLoading: boolean = false;

  constructor(public _router: Router, private _loaderService: LoaderService) {
    /** // FOR GLOBALE HTTP LOADER 
    this._loaderService.isLoading.subscribe((value: boolean) => {
      this.httpLoading = value;
    }); */
  }

  ngOnInit(): void {}
}
