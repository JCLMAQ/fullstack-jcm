import { DashboardStore } from './stores/dashboard.store';
import { IAM_AUTH_TOKEN, DICTIONARIES_TOKEN } from '@fe/tokens';
import { IamAuth } from '@fe/shared';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Dashboard } from './dashboard';

describe('Dashboard', () => {
  let component: Dashboard;
  let fixture: ComponentFixture<Dashboard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [
        DashboardStore,
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: IAM_AUTH_TOKEN, useExisting: IamAuth },
        { provide: DICTIONARIES_TOKEN, useValue: { en: {} } },
      ],
      imports: [Dashboard],
    }).compileComponents();

    fixture = TestBed.createComponent(Dashboard);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
