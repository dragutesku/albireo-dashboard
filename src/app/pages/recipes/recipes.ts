import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { Router, NavigationEnd, RouterOutlet } from '@angular/router';
import { filter, map } from 'rxjs/operators';

import { NzPageHeaderModule } from 'ng-zorro-antd/page-header';

@Component({
  selector: 'app-recipes',
  imports: [
    CommonModule, 
    RouterOutlet,
    NzPageHeaderModule
  ],
  templateUrl: './recipes.html',
  styleUrl: './recipes.css'
})
export class Recipes implements OnInit {
  private readonly title: Title = inject(Title);
  private readonly router: Router = inject(Router);

  public pageTitle: string = 'Recipes';

  ngOnInit(): void {
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd),
      map(() => this.title.getTitle())
    ).subscribe(title => {
      this.pageTitle = title;
    });
  }

  onBack(): void {
    console.log('onBack');
  }
}
