import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { PROCESS_CONFIG, ROLE_ACCESS_FCT } from '../shared/app-config';
import { ApiEngineServices } from '../shared/services/rest-api.service';
import { StorageService } from '../shared/services/storage.service';
import { Utilities } from '../shared/services/utilities.service';

@Component({
  selector: 'app-auth',
  templateUrl: './auth.component.html',
  styleUrls: ['./auth.component.scss'],
})
export class AuthComponent implements OnInit {
  appname = PROCESS_CONFIG.appname;
  year = PROCESS_CONFIG.projectYear;
  copyright = PROCESS_CONFIG.copyright;

  authForm: any;
  formValidators = false;

  isLoading = false;

  constructor(
    private _router: Router,
    private _toastr: ToastrService,
    private _apiEngine: ApiEngineServices,
    private _util: Utilities,
    private _storageService: StorageService
  ) {
    this.authForm = new FormGroup({
      login: new FormControl(null, [Validators.required]),
      password: new FormControl(null, [Validators.required]),
    });
  }

  ngOnInit(): void {}

  /** connexion utilisateur */
  connexion(_access: any) {
    if (this.authForm.invalid) {
      this.formValidators = true;
      return;
    }
    this.isLoading = true;

    const params = {} as any;
    params.actor = _access;
    params.accessFct = ROLE_ACCESS_FCT;
    params.process = PROCESS_CONFIG.processName;

    // const iteration = Math.floor(Math.random() * 9 + 1);
    // params.actor.password = this._util.encrypt(
    //   this._util.encode(params.actor.password, iteration),
    //   iteration
    // );
    
this._apiEngine.encryptPassword(params).subscribe(
  (encrypt) => {
    console.log("RES:",encrypt);
    params.actor.password = encrypt.session ? encrypt.session.password : ''
    this._apiEngine.signInActor(params).subscribe(
      (res) => {
        this.isLoading = false;
        if (res && !res.hasError && !res.hasCustomError) {
          this._storageService.saveCurrentActor(res);
          this._toastr.success('Connexion réussie');
          this._router.navigate(['mytasks']);
        } else {
          this._toastr.error(
            'Login ou môt de passe incorrect',
            "Echec d'authentication !"
          );
        }
      },
      (err) => {
        this.isLoading = false;
        this._toastr.error('Problême de communication', 'Erreur');
      }
    );
  } 
)
    
  }
}
