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
import { Layout } from './layout';

describe('Layout', () => {
  let component: Layout;
  let fixture: ComponentFixture<Layout>;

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
      imports: [Layout],
    }).compileComponents();

    fixture = TestBed.createComponent(Layout);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
