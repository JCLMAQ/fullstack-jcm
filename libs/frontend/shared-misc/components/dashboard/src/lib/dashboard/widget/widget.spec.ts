import { IdeasComponent } from '../widgets/ideas.component';
import { DashboardStore } from '../stores/dashboard.store';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Widget } from './widget';

describe('Widget', () => {
  let component: Widget;
  let fixture: ComponentFixture<Widget>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [DashboardStore],
      imports: [Widget],
    }).compileComponents();

    fixture = TestBed.createComponent(Widget);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('data', {
      id: 1,
      label: 'Ideas',
      content: IdeasComponent,
    });
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
