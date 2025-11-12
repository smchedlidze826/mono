import { CommonModule } from '@angular/common';
import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';

import '@carbon/web-components/es/components/button/index.js';
import '@carbon/web-components/es/components/grid/index.js';
import '@carbon/web-components/es/components/tile/index.js';
import '@carbon/web-components/es/components/tag/index.js';

@Component({
  imports: [CommonModule],
  selector: 'app-reports-entry',
  templateUrl: './entry.component.html',
  styleUrl: './entry.component.scss',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class RemoteEntry {
  readonly reports = [
    {
      name: 'MRR',
      metric: '$243k',
      description: 'Monthly recurring revenue across all regions.',
      updated: 'Updated 2 minutes ago',
      trend: 'positive',
    },
    {
      name: 'Support backlog',
      metric: '38',
      description: 'Open tickets waiting for engineering triage.',
      updated: 'Updated 8 minutes ago',
      trend: 'negative',
    },
    {
      name: 'NPS',
      metric: '+56',
      description: 'Trailing 30 day satisfaction score.',
      updated: 'Updated 1 hour ago',
      trend: 'positive',
    },
  ];

  protected trendKind(trend: string) {
    return trend === 'negative' ? 'red' : 'green';
  }
}
