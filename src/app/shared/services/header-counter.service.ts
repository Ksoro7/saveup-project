import { Injectable } from "@angular/core";
import { BehaviorSubject } from "rxjs";

@Injectable({
    providedIn: 'root'
})
export class HeaderCounterService {

    public countTaskOffer = new BehaviorSubject(0);
    public countMyTask = new BehaviorSubject(0);
    public countNumeroDisponible = new BehaviorSubject("n/a");

    nbTaskOffers = this.countTaskOffer.asObservable();
    nbMyTask = this.countMyTask.asObservable();
    nbreNumeroDisponible = this.countNumeroDisponible.asObservable();

    public setCountTaskOffer(num : number) {
        if (!num || num == null ) { num = 0};
        this.countTaskOffer.next(num);
    }

    public setCountMyTask(num : number) {
        if (!num || num == null ) { num = 0};
        this.countMyTask.next(num);
    }

    public setCountNumeroDisponible(num : number) {
        if (!num || num == null ) { num = 0};
        this.countNumeroDisponible.next(num.toString());
    }
}

