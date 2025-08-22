import { CommonModule } from '@angular/common';
import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzEmptyModule } from 'ng-zorro-antd/empty';
import { NzSwitchModule } from 'ng-zorro-antd/switch';
import { NzSkeletonModule } from 'ng-zorro-antd/skeleton';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzPopconfirmModule } from 'ng-zorro-antd/popconfirm';
import { RecipesService } from 'src/app/shared/services/recipes.service';
import { FormsModule } from '@angular/forms';
import { UiErrorMessage } from 'src/app/shared/components/ui-error-message/ui-error-message';


@Component({
  selector: 'app-recipes-all',
  imports: [
    CommonModule,
    NzButtonModule,
    NzCardModule,
    NzGridModule,
    NzEmptyModule,
    NzSwitchModule,
    NzSkeletonModule,
    NzIconModule,
    NzPopconfirmModule,
    FormsModule,
    UiErrorMessage
  ],
  templateUrl: './recipes-all.html',
  styleUrl: './recipes-all.css'
})
export class RecipesAll implements OnInit, OnDestroy {
  public readonly recipesService = inject(RecipesService);
  private readonly router = inject(Router);
  private readonly destroy$ = new Subject<void>();
  private deletingRecipes = new Set<string>();

  ngOnInit() {
    this.recipesService.loadRecipes();
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

  navigateToRecipe(recipeId: string): void {
    this.router.navigate(['/recipes', recipeId]);
  }

  deleteRecipe(recipeId: string): void {
    // Prevent multiple simultaneous deletes of the same recipe
    if (this.deletingRecipes.has(recipeId)) {
      console.log('Delete already in progress for recipe:', recipeId);
      return;
    }

    this.deletingRecipes.add(recipeId);

    this.recipesService.deleteRecipe(recipeId)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: () => {
          console.log('Recipe deleted successfully');
          this.recipesService.removeRecipeFromState(recipeId);
          this.deletingRecipes.delete(recipeId);
        },
        error: (error) => {
          console.error('Error deleting recipe:', error);
          this.deletingRecipes.delete(recipeId);
        }
      });
  }
}

