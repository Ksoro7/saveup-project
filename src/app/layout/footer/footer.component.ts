import { Component, OnInit } from '@angular/core';
import { PROCESS_CONFIG } from 'src/app/shared/app-config';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss'],
})
export class FooterComponent implements OnInit {
  appname = PROCESS_CONFIG.appname;
  year = PROCESS_CONFIG.projectYear;
  copyright = PROCESS_CONFIG.copyright;

  constructor() {
  }

  ngOnInit(): void {}
}
