import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  imports: [CommonModule],
  selector: 'app-reports-entry',
  templateUrl: './entry.component.html',
  styleUrl: './entry.component.scss',
})
export class RemoteEntry {
  readonly reports = [
    {
      name: 'MRR',
      metric: '$243k',
      description: 'Monthly recurring revenue across all regions.',
      updated: 'Updated 2 minutes ago',
    },
    {
      name: 'Support backlog',
      metric: '38',
      description: 'Open tickets waiting for engineering triage.',
      updated: 'Updated 8 minutes ago',
    },
    {
      name: 'NPS',
      metric: '+56',
      description: 'Trailing 30 day satisfaction score.',
      updated: 'Updated 1 hour ago',
    },
  ];
}
