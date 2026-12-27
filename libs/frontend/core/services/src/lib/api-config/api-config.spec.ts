import { ENVIRONMENT_TOKEN } from '@fe/tokens';
import { TestBed } from '@angular/core/testing';

import { ApiConfig } from './api-config';

describe('ApiConfig', () => {
  let service: ApiConfig;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        {
          provide: ENVIRONMENT_TOKEN,
          useValue: { API_BACKEND_URL: 'http://localhost:3500' },
        },
      ],
    });
    service = TestBed.inject(ApiConfig);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
