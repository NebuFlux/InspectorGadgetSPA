import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AlertListing } from './alert-listing';

describe('AlertListing', () => {
  let component: AlertListing;
  let fixture: ComponentFixture<AlertListing>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AlertListing]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AlertListing);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
