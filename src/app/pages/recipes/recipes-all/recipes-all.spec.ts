import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RecipesAll } from './recipes-all';

describe('RecipesAll', () => {
  let component: RecipesAll;
  let fixture: ComponentFixture<RecipesAll>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RecipesAll]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RecipesAll);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
