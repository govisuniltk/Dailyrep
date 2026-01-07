import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewExercise } from './view-exercise';

describe('ViewExercise', () => {
  let component: ViewExercise;
  let fixture: ComponentFixture<ViewExercise>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewExercise]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViewExercise);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
