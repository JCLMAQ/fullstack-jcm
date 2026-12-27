import { widgetsDirectory } from '../widgets-directory';
import { DashboardStore } from '../../stores/dashboard.store';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { WidgetOptions } from './widget-options';

describe('WidgetOptions', () => {
  let component: WidgetOptions;
  let fixture: ComponentFixture<WidgetOptions>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [DashboardStore],
      imports: [WidgetOptions],
    }).compileComponents();

    fixture = TestBed.createComponent(WidgetOptions);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('data', widgetsDirectory[0]);
    fixture.componentRef.setInput('showOptions', false);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
