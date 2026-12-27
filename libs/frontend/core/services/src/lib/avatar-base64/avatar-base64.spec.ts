import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';
import { ENVIRONMENT_TOKEN } from '@fe/tokens';
import { TestBed } from '@angular/core/testing';

import { AvatarBase64 } from './avatar-base64';

describe('AvatarBase64', () => {
  let service: AvatarBase64;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        {
          provide: ENVIRONMENT_TOKEN,
          useValue: { API_BACKEND_URL: 'http://localhost:3500' },
        },
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    });
    service = TestBed.inject(AvatarBase64);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
