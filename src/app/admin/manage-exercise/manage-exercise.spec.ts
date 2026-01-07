import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManageExercise } from './manage-exercise';

describe('ManageExercise', () => {
  let component: ManageExercise;
  let fixture: ComponentFixture<ManageExercise>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ManageExercise]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ManageExercise);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
