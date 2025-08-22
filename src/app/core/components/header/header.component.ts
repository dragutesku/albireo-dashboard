import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { NzTypographyModule } from 'ng-zorro-antd/typography';


@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
  imports: [
    CommonModule, 
    NzTypographyModule
  ],
})
export class HeaderComponent {}
