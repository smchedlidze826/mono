import { CommonModule } from '@angular/common';
import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';

import '@carbon/web-components/es/components/button/index.js';
import '@carbon/web-components/es/components/grid/index.js';
import '@carbon/web-components/es/components/link/index.js';
import '@carbon/web-components/es/components/tag/index.js';
import '@carbon/web-components/es/components/accordion/index.js';
import '@carbon/web-components/es/components/tile/index.js';

@Component({
  imports: [CommonModule],
  selector: 'app-admin-entry',
  templateUrl: './entry.component.html',
  styleUrl: './entry.component.scss',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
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

  protected deltaKind(delta: number) {
    return delta >= 0 ? 'green' : 'red';
  }

  protected statusKind(status: string) {
    switch (status) {
      case 'Complete':
        return 'green';
      case 'Queued':
        return 'purple';
      default:
        return 'cyan';
    }
  }
}
