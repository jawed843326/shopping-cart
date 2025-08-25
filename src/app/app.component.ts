import { HttpClient } from '@angular/common/http';
import { Component, OnChanges } from '@angular/core';
import { catchError, combineLatest, concat, filter, interval, map, of, throwError, tap, merge, withLatestFrom, delay, mergeMap, take, fromEvent, Observable, share, Subject, } from 'rxjs';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  standalone: false,
  styleUrl: './app.component.css'
})
export class AppComponent{

  constructor(private http: HttpClient) {
     const randomeNumbers$ = new Observable(obserber=> {
      const number = Math.random()*100;
      obserber.next(number);
      obserber.complete();
     }).pipe(share());

     randomeNumbers$.subscribe(n=>console.log('subscriber 1',n));
     randomeNumbers$.subscribe(n=>console.log('subscriber 2',n));
     randomeNumbers$.subscribe(n=>console.log('subscriber 3',n));
    
     const number = new Subject<number>();
     number.subscribe(n=>console.log('subscriber 1',n));
     number.subscribe(n=>console.log('subscriber 2',n));
     number.subscribe(n=>console.log('subscriber 3',n));
     
     number.next(Math.random()*100);
    
  }
}