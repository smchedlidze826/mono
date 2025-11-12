import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  imports: [CommonModule],
  selector: 'app-admin-entry',
  templateUrl: './entry.component.html',
  styleUrl: './entry.component.scss',
})
export class RemoteEntry {
  readonly stats = [
    { label: 'Active users', value: 1842, delta: 6 },
    { label: 'Pending invites', value: 24, delta: -3 },
    { label: 'Deployments today', value: 8, delta: 2 },
  ];

  readonly tasks = [
    { title: 'Audit logging', owner: 'Security', status: 'In progress' },
    { title: 'Certificates rotation', owner: 'Platform', status: 'Queued' },
    { title: 'Data retention update', owner: 'Compliance', status: 'Complete' },
  ];
}
