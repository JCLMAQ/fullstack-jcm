import { provideTranslateService } from '@ngx-translate/core';
import { MENU_ITEMS_TOKEN, DICTIONARIES_TOKEN } from '@fe/tokens';
import { provideRouter } from '@angular/router';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MenuItem } from './menu-item';

describe('MenuItem', () => {
  let component: MenuItem;
  let fixture: ComponentFixture<MenuItem>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideTranslateService(),
        { provide: DICTIONARIES_TOKEN, useValue: { en: {} } },
        { provide: MENU_ITEMS_TOKEN, useValue: [] },
      ],
      imports: [MenuItem],
    }).compileComponents();

    fixture = TestBed.createComponent(MenuItem);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('item', {
      icon: 'home',
      label: 'Home',
      route: '/',
    });
    fixture.componentRef.setInput('collapsed', false);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
