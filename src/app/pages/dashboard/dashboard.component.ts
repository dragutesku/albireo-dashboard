import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzGridModule } from 'ng-zorro-antd/grid';

import { RecipesService } from 'src/app/shared/services/recipes.service';


@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
  standalone: true,
  imports: [
    CommonModule, 
    NzButtonModule,
    NzCardModule,
    NzGridModule
  ],
})
export class DashboardComponent {

    constructor(public recipesService: RecipesService) {}

    ngOnInit() {
      this.recipesService.loadRecipes();
    }
}
