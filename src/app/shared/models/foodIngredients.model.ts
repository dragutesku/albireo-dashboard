export interface FoodIngredients {
  content: FoodIngredient[];
  totalElements: number;
  totalPages: number;
  last: boolean;
  first: boolean;
  empty: boolean;
  number: number;
  numberOfElements: number;
  size: number;
  pageable: {
    pageNumber: number;
    pageSize: number;
    sort: {
      sorted: boolean;
      unsorted: boolean;
      empty: boolean;
    };
    offset: number;
  };
  sort: {
    sorted: boolean;
    unsorted: boolean;
    empty: boolean;
  };
}

export interface FoodIngredient {
  id: number;
  foodId: number;
  foodName: string;
  foodScientificName: string;
}

export interface FoodPart {
  id: string;
  partName: string;
  partDescription: string | null;
  nutritionalData: FoodPartNutrients[];
}

export interface FoodPartNutrients {
  id: string;
  foodPartId: string;
  nutrientName: string;
  content: number | null;
  minValue: number | null;
  maxValue: number | null;
  unit: string | null;
  preparationType: string;
  standardContent: number | null;
  createdAt: string;
  updatedAt: string;
}
