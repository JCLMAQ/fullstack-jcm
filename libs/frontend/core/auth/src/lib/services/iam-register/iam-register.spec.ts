import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';

import { IamRegisterService } from './iam-register';

describe('IamRegisterService', () => {
  let service: IamRegisterService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(IamRegisterService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
