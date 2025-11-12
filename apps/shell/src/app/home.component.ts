import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="home">
      <h1>Welcome to the Shell</h1>
      <p class="lede">
        This host application stitches together multiple Angular microfrontends
        via Webpack Module Federation.
      </p>

      <ul>
        <li>Select <strong>Admin</strong> to view environment controls.</li>
        <li>Select <strong>Reports</strong> to view live reporting widgets.</li>
      </ul>
    </section>
  `,
})
export class HomeComponent {}
