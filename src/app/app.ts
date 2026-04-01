import { Component, signal } from '@angular/core';
import { Table } from './projects/ui-components/table/table';

@Component({
  selector: 'app-root',
  imports: [Table],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('angular-knowledge-base');
}
