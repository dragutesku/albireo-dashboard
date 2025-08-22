import { TestBed } from '@angular/core/testing';

import { FoodIngredientsService } from './food-ingredients.service';

describe('FoodIngredientsService', () => {
  let service: FoodIngredientsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FoodIngredientsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
