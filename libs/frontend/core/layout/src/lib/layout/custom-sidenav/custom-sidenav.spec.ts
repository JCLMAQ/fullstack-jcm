import { provideTranslateService } from '@ngx-translate/core';
import {
  IAM_AUTH_TOKEN,
  MENU_ITEMS_TOKEN,
  DICTIONARIES_TOKEN,
} from '@fe/tokens';
import { provideRouter } from '@angular/router';
import { IamAuth } from '@fe/shared';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CustomSidenav } from './custom-sidenav';

describe('CustomSidenav', () => {
  let component: CustomSidenav;
  let fixture: ComponentFixture<CustomSidenav>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: IAM_AUTH_TOKEN, useExisting: IamAuth },
        provideRouter([]),
        provideTranslateService(),
        { provide: DICTIONARIES_TOKEN, useValue: { en: {} } },
        { provide: MENU_ITEMS_TOKEN, useValue: [] },
      ],
      imports: [CustomSidenav],
    }).compileComponents();

    fixture = TestBed.createComponent(CustomSidenav);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
