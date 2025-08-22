import { computed, Injectable, signal } from '@angular/core';
import { Recipe } from '../models/recipes.model';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { catchError, finalize, Observable, retry, tap, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class RecipesService {
  private readonly baseUrl = 'http://localhost:8080/api/v1/recipes';

  // Signals for reactive state
  private recipeSignal = signal<Recipe[]>([]);
  private recipeByIdSignal = signal<Recipe | null>(null);
  private loadingSignal = signal<boolean>(false);
  private errorSignal = signal<string | null>(null);

  // Public readonly signals
  readonly recipes = this.recipeSignal.asReadonly();
  readonly recipeById = this.recipeByIdSignal.asReadonly();
  readonly loading = this.loadingSignal.asReadonly();   
  readonly error = this.errorSignal.asReadonly();
  readonly recipeCount = computed(() => this.recipeSignal().length);

  constructor(private http: HttpClient) {}

    // Load all recipes
    loadRecipes(): void {
      this.loadingSignal.set(true);
      this.errorSignal.set(null);

      this.http.get<Recipe[]>(this.baseUrl).pipe(
        retry(2),
        catchError(this.handleError.bind(this)),
        tap(recipes => {
          this.recipeSignal.set(recipes);
          this.loadingSignal.set(false);
        })
      ).subscribe();
    }

    // Load recipe by id
    loadRecipe(recipeId: string) {
      this.loadingSignal.set(true);
      this.errorSignal.set(null);

      return this.http.get<Recipe>(`${this.baseUrl}/${recipeId}`).pipe(
        retry(2),
        catchError(this.handleError.bind(this)),
        tap(recipe => {
          this.recipeByIdSignal.set(recipe);
          this.loadingSignal.set(false);
        })
      ).subscribe();
    }

    // Save new recipe
    saveRecipe(recipe: any): Observable<Recipe> {
      this.loadingSignal.set(true);
      this.errorSignal.set(null);

      return this.http.post<Recipe>(this.baseUrl, recipe).pipe(
        retry(2),
        catchError(this.handleError.bind(this)),
        tap(() => this.loadingSignal.set(false))
      );
    }

    // Delete recipe
    deleteRecipe(recipeId: string): Observable<any> {
      const deleteUrl = `${this.baseUrl}/${recipeId}`;
      console.log('Delete URL:', deleteUrl);
      console.log('Recipe ID:', recipeId);

      return this.http.delete(deleteUrl).pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Delete failed:', error);
          return throwError(() => error);
        })
      );
    }

    // Remove recipe from local state (call this after successful delete)
    removeRecipeFromState(recipeId: string): void {
      const currentRecipes = this.recipeSignal();
      if (currentRecipes) {
        const updatedRecipes = currentRecipes.filter(recipe => recipe.id !== recipeId);
        this.recipeSignal.set(updatedRecipes);
      }
    }

    private handleError(error: HttpErrorResponse): Observable<never> {
      let errorMessage = 'An error occurred';

      if (error.error instanceof ErrorEvent) {
        // Client-side error
        errorMessage = `Error: ${error.error.message}`;
      } else {
        // Server-side error
        errorMessage = `Error Code: ${error.status}\nMessage: ${error.message}`;
      }

      this.errorSignal.set(errorMessage);
      this.loadingSignal.set(false);

      return throwError(() => new Error(errorMessage));
    }
}
