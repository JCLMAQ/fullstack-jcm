import { widgetsDirectory } from '../widgets-directory';
import { DashboardStore } from '../../stores/dashboard.store';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { WidgetHeader } from './widget-header';

describe('WidgetHeader', () => {
  let component: WidgetHeader;
  let fixture: ComponentFixture<WidgetHeader>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [DashboardStore],
      imports: [WidgetHeader],
    }).compileComponents();

    fixture = TestBed.createComponent(WidgetHeader);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('data', widgetsDirectory[0]);
    fixture.componentRef.setInput('showOptions', false);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
