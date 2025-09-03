import { Component, computed, effect, input, model, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('angular-devtools-integration');
  // Primitive signals
  firstName = signal<string>('John');
  lastName = signal<string>('Doe');

  // Computed signal
  fullName = computed(() => `${this.firstName()} ${this.lastName()}`);

  // Effect to log whenever fullName changes
  constructor() {
    effect(() => {
      console.log(`[Signal Debug] Full Name changed to: ${this.fullName()}`);
    });
  }

  // Methods to update signals
  updateFirstName(newName: string) {
    this.firstName.set(newName);
  }

  updateLastName(newName: string) {
    this.lastName.set(newName);
  }
}
