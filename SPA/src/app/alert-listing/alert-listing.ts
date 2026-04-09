import { Component, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatPaginatorModule, MatPaginator, PageEvent } from '@angular/material/paginator';
import { MatSortModule, MatSort, Sort } from '@angular/material/sort';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { Alert } from '../models/alert';
import { AlertData } from '../services/alert-data';
import { Authentication } from '../services/authentication';
import { Router } from '@angular/router';

@Component({
  selector: 'app-alert-listing',
  imports: [
    CommonModule,
    FormsModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule
  ],
  templateUrl: './alert-listing.html',
  styleUrl: './alert-listing.css'
})
export class AlertListing implements OnInit {
  alerts: Alert[] = [];
  total = 0;
  page = 1;
  limit = 25;
  sort = 'reported';
  order = 'desc';
  category = '';
  search = '';
  from?: Date;
  to?:  Date;
  displayedColumns = ['source', 'source_port', 'destination', 'destination_port', 'category', 'reported'];


  constructor(
    private router: Router,
    private alertData: AlertData,
    private authenticationService: Authentication
  ) {}

  ngOnInit(): void {
    if (!this.authenticationService.isLoggedIn()){
      // Redict to Login page if not logged in
      this.router.navigate(['/login']);
    } else{
    this.loadAlerts();
    }
  }

  loadAlerts(): void {
    this.alertData.getAlerts({
      page: this.page,
      limit: this.limit,
      sort: this.sort,
      order: this.order,
      category: this.category || undefined,
      search: this.search || undefined,
      from: this.from || undefined,
      to: this.to || undefined
    }).subscribe({
      next: (res) => {
        this.alerts = res.alerts;
        this.total = res.total;
      },
      error: (err) => console.log('Error: ' + err)
    });
  }

  onPageChange(event: PageEvent): void {
    this.page = event.pageIndex + 1;
    this.limit = event.pageSize;
    this.loadAlerts();
  }

  onSortChange(event: Sort): void {
    this.sort = event.active;
    this.order = event.direction || 'desc';
    this.page = 1;
    this.loadAlerts();
  }

  onSearch(): void {
    this.page = 1;
    this.loadAlerts();
  }

  onCategoryChange(): void {
    this.page = 1;
    this.loadAlerts();
  }

  public isLoggedIn() {
    return this.authenticationService.isLoggedIn();
  }
}
