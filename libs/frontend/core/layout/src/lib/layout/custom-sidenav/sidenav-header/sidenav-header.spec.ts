import { provideRouter } from '@angular/router';
import {
  ENVIRONMENT_TOKEN,
  IAM_AUTH_TOKEN,
  DICTIONARIES_TOKEN,
} from '@fe/tokens';
import { IamAuth } from '@fe/shared';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SidenavHeader } from './sidenav-header';

describe('SidenavHeader', () => {
  let component: SidenavHeader;
  let fixture: ComponentFixture<SidenavHeader>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [
        {
          provide: ENVIRONMENT_TOKEN,
          useValue: { API_BACKEND_URL: 'http://localhost:3500' },
        },
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: IAM_AUTH_TOKEN, useExisting: IamAuth },
        { provide: DICTIONARIES_TOKEN, useValue: { en: {} } },
        provideRouter([]),
      ],
      imports: [SidenavHeader],
    }).compileComponents();

    fixture = TestBed.createComponent(SidenavHeader);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
