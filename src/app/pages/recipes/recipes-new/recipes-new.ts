import { FoodIngredient, FoodIngredients, FoodPart } from './../../../shared/models/foodIngredients.model';
import { Component, inject, OnInit, effect, computed, OnDestroy  } from '@angular/core';
import { 
  NonNullableFormBuilder, 
  ReactiveFormsModule,
  Validators,
  FormArray 
} from '@angular/forms';
import { Subject, takeUntil } from 'rxjs';

import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzFloatButtonModule } from 'ng-zorro-antd/float-button';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzModalModule } from 'ng-zorro-antd/modal'
import { FoodIngredientsService } from 'src/app/shared/services/food-ingredients.service';
import { RecipesService } from 'src/app/shared/services/recipes.service';
import { NzEmptyModule } from 'ng-zorro-antd/empty';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { NzInputNumberModule } from 'ng-zorro-antd/input-number';
import { NzPaginationModule } from 'ng-zorro-antd/pagination';


@Component({
  selector: 'app-recipes-new',
  imports: [
    ReactiveFormsModule, 
    NzButtonModule, 
    NzFormModule, 
    NzInputModule,
    NzFloatButtonModule,
    NzIconModule,
    NzModalModule,
    NzEmptyModule,
    NzSelectModule,
    NzInputNumberModule,
    NzPaginationModule 
  ],
  templateUrl: './recipes-new.html',
  styleUrl: './recipes-new.css'
})
export class RecipesNew implements OnInit, OnDestroy {
  public foodIngredientsService = inject(FoodIngredientsService);
  private recipesService = inject(RecipesService);
  

  showParts = computed(() => this.foodIngredientsService.foodParts().length > 0);
  isVisible = false;

  private destroy$ = new Subject<void>();
  private formBuilder = inject(NonNullableFormBuilder);

  recipeForm = this.formBuilder.group({
    title: this.formBuilder.control('', {
      validators: [Validators.required, Validators.minLength(3)]
    }),
    author: this.formBuilder.control('Alexandru Dragutescu'),
    description: this.formBuilder.control('', {
      validators: [
        Validators.required, 
        Validators.minLength(10),
        Validators.maxLength(250)
      ]
    }),
    prepTime: this.formBuilder.control(0, {
      validators: [Validators.required, Validators.min(0)]
    }),
    cookTime: this.formBuilder.control(0, {
      validators: [Validators.required, Validators.min(0)]
    }),
    ingredients: this.formBuilder.array([]),
    instructions: this.formBuilder.array([])
  })

  get ingredients(): FormArray {
    return this.recipeForm.get('ingredients') as FormArray;
  }

  get instructions(): FormArray {
    return this.recipeForm.get('instructions') as FormArray;
  }

  ngOnInit(): void {
    this.foodIngredientsService.loadAllFoodIngredients();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }


  openIngredientModal() {
    this.isVisible = true;
    this.foodIngredientsService.clearFoodParts();
    console.log('Open ingredient modal');
  }

  handleOk(): void {
    console.log('Button ok clicked!');
    this.isVisible = false;
  }

  handleCancel(): void {
    console.log('Button cancel clicked!');
    this.isVisible = false;
  }

  handleIngredientParts(ingredient: FoodIngredient) {
    this.foodIngredientsService.clearFoodParts();
    
    this.foodIngredientsService.getFoodIngredientParts(ingredient.id)
      .pipe(takeUntil(this.destroy$))
      .subscribe(parts => {
        if (parts.length === 0) {
          // No parts found, select the ingredient directly
          this.selectIngredient(ingredient);
        }
        // If parts exist, showParts computed signal will handle showing them
      });
  }

  handlePageChange(event: number) {
    console.log(event)
    this.foodIngredientsService.loadAllFoodIngredients(event, 10);
  }

  selectIngredient(ingredient: any, part: any = {}) {
    const ingredientObj = this.formBuilder.group({
      item: ingredient.foodName ?? '',
      itemPartName: part.partName ?? '',
      quantity: [0, Validators.min(0)],
      unit: 'grams',
      foodIngredientId: ingredient.id,
      foodPartId: part.id ?? '',
    });
    
    this.ingredients.push(ingredientObj);
    this.isVisible = false;
    this.foodIngredientsService.clearFoodParts();

    console.log(this.ingredients);
  }

  addInstruction() {
    const currentStep = this.instructions.length;
    const instructionObj = this.formBuilder.group({
      step: currentStep,
      text: ['', Validators.required],
      instructionOrder: currentStep
    });
    
    this.instructions.push(instructionObj);
  }

  removeInstruction(index: number) {
    this.instructions.removeAt(index);
    // Update step numbers and instruction order for remaining items
    this.instructions.controls.forEach((control, i) => {
      control.patchValue({
        step: i,
        instructionOrder: i
      });
    });
  }

  submitForm() {
    // Mark all fields as touched to show validation errors
    Object.keys(this.recipeForm.controls).forEach(key => {
      this.recipeForm.get(key)?.markAsTouched();
    });

    if (this.recipeForm.valid) {
      const recipeData = this.recipeForm.value;
      
      this.recipesService.saveRecipe(recipeData)
        .pipe(takeUntil(this.destroy$))
        .subscribe({
          next: (savedRecipe) => {
            console.log("Recipe saved successfully", savedRecipe);
            // Optionally reset form or navigate
            this.recipeForm.reset();
          },
          error: (error) => {
            console.error("Error saving recipe", error);
          }
        });
    } else {
      console.log("Form is invalid - please check the error messages");
    }
  }
}
