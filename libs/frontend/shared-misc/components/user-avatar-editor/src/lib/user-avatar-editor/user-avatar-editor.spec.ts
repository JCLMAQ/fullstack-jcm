import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';
import { MatDialogRef } from '@angular/material/dialog';
import { ENVIRONMENT_TOKEN } from '@fe/tokens';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UserAvatarEditor } from './user-avatar-editor';

describe('UserAvatarEditor', () => {
  let component: UserAvatarEditor;
  let fixture: ComponentFixture<UserAvatarEditor>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [
        {
          provide: ENVIRONMENT_TOKEN,
          useValue: { API_BACKEND_URL: 'http://localhost:3500' },
        },
        { provide: MatDialogRef, useValue: { close: jest.fn() } },
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
      imports: [UserAvatarEditor],
    }).compileComponents();

    fixture = TestBed.createComponent(UserAvatarEditor);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
