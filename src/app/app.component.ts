import { Component, Input, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AppComponent {
  private _nome: string = '---';
  @Input() set nome(value: string) { this._nome = value; }
  get nome() { return this._nome; }
}
