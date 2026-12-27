import { provideTranslateService } from '@ngx-translate/core';
import { MENU_ITEMS_TOKEN, DICTIONARIES_TOKEN } from '@fe/tokens';
import { TestBed } from '@angular/core/testing';

import { DictionaryService } from './dictionary-service';

describe('DictionaryService', () => {
  let service: DictionaryService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideTranslateService(),
        { provide: DICTIONARIES_TOKEN, useValue: { en: {} } },
        { provide: MENU_ITEMS_TOKEN, useValue: [] },
      ],
    });
    service = TestBed.inject(DictionaryService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
