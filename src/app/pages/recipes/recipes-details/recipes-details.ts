import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { RecipesService } from 'src/app/shared/services/recipes.service';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzSpinModule } from 'ng-zorro-antd/spin';

@Component({
  selector: 'app-recipes-details',
  imports: [NzCardModule, NzIconModule, NzSpinModule],
  templateUrl: './recipes-details.html',
  styleUrl: './recipes-details.css'
})
export class RecipesDetails implements OnInit {
  private route = inject(ActivatedRoute);
  public readonly recipesService = inject(RecipesService);

  readonly recipeId: string;

  constructor() {
    this.recipeId = this.route.snapshot.paramMap.get('id') ?? '';
  }

  ngOnInit(): void {
    this.recipesService.loadRecipe(this.recipeId);
  }
}
