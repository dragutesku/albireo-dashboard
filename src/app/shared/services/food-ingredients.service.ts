import { HttpClient, HttpErrorResponse, HttpParams } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { FoodIngredients, FoodPart } from '../models';
import { catchError, Observable, retry, tap, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FoodIngredientsService {
  private httpClient = inject(HttpClient);

  private readonly baseUrl = 'http://192.168.3.34:8080/api/v1/foodIngredients';

  private foodIngredientsSignal = signal<FoodIngredients | null>(null);
  private foodPartSignal = signal<FoodPart[]>([]);

  private loadingSignal = signal<boolean>(false);
  private errorSignal = signal<string | null>(null);

  readonly foodIngredients = this.foodIngredientsSignal.asReadonly();
  readonly foodParts = this.foodPartSignal.asReadonly();

  readonly loading = this.loadingSignal.asReadonly();
  readonly error = this.errorSignal.asReadonly();

  loadAllFoodIngredients(page: number = 0, size: number = 10): void {
    this.loadingSignal.set(true);
    this.errorSignal.set(null);

    const params = new HttpParams()
      .set('page', page.toString())
      .set('size', size.toString());

    this.httpClient.get<FoodIngredients>(this.baseUrl, { params }).pipe(
      retry(2),
      catchError(this.handleError.bind(this)),
      tap(foodIngredients => {
        this.foodIngredientsSignal.set(foodIngredients);
        this.loadingSignal.set(false);
      })
    ).subscribe();
  }

  getFoodIngredientParts(ingredientId: number): Observable<FoodPart[]> {
    this.loadingSignal.set(true);
    this.errorSignal.set(null);

    return this.httpClient.get<FoodPart[]>(`${this.baseUrl}/${ingredientId}/parts`)
    .pipe(
      retry(2),
      catchError(this.handleError.bind(this)),
      tap(foodParts => {
        this.foodPartSignal.set(foodParts);
        this.loadingSignal.set(false);
      })
    );
  }

  clearFoodParts(): void {
    this.foodPartSignal.set([]);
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
