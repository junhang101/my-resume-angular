import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ViewResume } from './view-resume';

describe('ViewResume', () => {
  let component: ViewResume;
  let fixture: ComponentFixture<ViewResume>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewResume],
    }).compileComponents();

    fixture = TestBed.createComponent(ViewResume);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
