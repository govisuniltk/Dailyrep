import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SavedExercise } from './saved-exercise';

describe('SavedExercise', () => {
  let component: SavedExercise;
  let fixture: ComponentFixture<SavedExercise>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SavedExercise]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SavedExercise);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
