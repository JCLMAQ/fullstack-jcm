import { provideRouter } from '@angular/router';
import { IAM_AUTH_TOKEN, DICTIONARIES_TOKEN } from '@fe/tokens';
import { IamAuth } from '@fe/shared';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Login } from './login';

describe('Login', () => {
  let component: Login;
  let fixture: ComponentFixture<Login>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: IAM_AUTH_TOKEN, useExisting: IamAuth },
        { provide: DICTIONARIES_TOKEN, useValue: { en: {} } },
        provideRouter([]),
      ],
      imports: [Login],
    }).compileComponents();

    fixture = TestBed.createComponent(Login);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
