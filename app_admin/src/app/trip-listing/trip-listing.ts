import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Trip } from '../models/alert';
import { TripData } from '../services/trip-data'
import { TripCard } from '../trip-card/trip-card';
import { Router } from '@angular/router';
import { Authentication } from '../services/authentication';

@Component({
  selector: 'app-trip-listing',
  imports: [CommonModule, TripCard],
  templateUrl: './trip-listing.html',
  styleUrl: './trip-listing.css',
  providers: [TripData]
})
export class TripListing implements OnInit {
  trips!: Trip[];
  message: string ='';

  constructor(
    private tripData: TripData,
    private router: Router,
    private cdr: ChangeDetectorRef,
    private authenticationService: Authentication
    ) {
    //console.log('trip-listing constructor');
  }

  public isLoggedIn(){
    return this.authenticationService.isLoggedIn();
  }

  public addTrip(): void {
    this.router.navigate(['add-trip'])
  }

  private getStuff(): void {
    this.tripData.getTrips()
      .subscribe({
        next: (value: Trip[]) => {
          this.trips = value;
          if(value.length > 0)
          {
            this.message = 'there are ' + value.length + ' trips available.';
          }
          else {
            this.message = 'There were no trips retrieved from the database';
          }
          //console.log(this.message);
          this.cdr.detectChanges();
        },
        error: (error: any) => {
          console.log('Error: ' + error);
        }
      })
  }

  ngOnInit(): void{
    //console.log('ngOnInit');
    this.getStuff();
  }

}
