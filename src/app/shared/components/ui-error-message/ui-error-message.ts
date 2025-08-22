import { Component, input } from '@angular/core';

import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzResultModule } from 'ng-zorro-antd/result';


@Component({
  selector: 'app-ui-error-message',
  imports: [NzButtonModule, NzResultModule],
  templateUrl: './ui-error-message.html',
  styleUrl: './ui-error-message.css'
})
export class UiErrorMessage {
  message = input<string>('');
}
