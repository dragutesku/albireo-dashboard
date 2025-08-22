import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RecipesNew } from './recipes-new';

describe('RecipesNew', () => {
  let component: RecipesNew;
  let fixture: ComponentFixture<RecipesNew>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RecipesNew]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RecipesNew);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
