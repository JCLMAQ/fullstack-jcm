import { provideRouter } from '@angular/router';
import { IAM_AUTH_TOKEN, DICTIONARIES_TOKEN } from '@fe/tokens';
import { IamAuth } from '@fe/shared';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';

import { RegisterService } from './register.service';

describe('RegisterService', () => {
  let service: RegisterService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: IAM_AUTH_TOKEN, useExisting: IamAuth },
        { provide: DICTIONARIES_TOKEN, useValue: { en: {} } },
        provideRouter([]),
      ],
    });
    service = TestBed.inject(RegisterService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
