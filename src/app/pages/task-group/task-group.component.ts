import { Component, OnInit } from '@angular/core';
import { HeaderCounterService } from 'src/app/shared/services/header-counter.service';

@Component({
  selector: 'app-task-group',
  templateUrl: './task-group.component.html',
  styleUrls: ['./task-group.component.scss']
})
export class TaskGroupComponent implements OnInit {

  count : any
  constructor(
    public _headerCounter : HeaderCounterService) { }

  ngOnInit(): void {
    // this.count = this._headerCounter.getCountTaskOffer();

    this._headerCounter.countMyTask.subscribe(n => this.count = n);
  }

}
