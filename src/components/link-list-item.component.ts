import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LinkListItemBaseComponent } from './link-list-item-base.component';

@Component({
  selector: 'app-link-list-item',
  standalone: true,
  imports: [CommonModule, LinkListItemBaseComponent],
  template: `
    <app-link-list-item-base
      [href]="href"
      [loading]="loading"
      [linkTarget]="target"
      [defaultIcon]="icon"
      class="simple-link-item"
    >
      <ng-content select="[slot=icon]" slot="icon"></ng-content>
      
      <div class="simple-content">
        <ng-content>
          <span *ngIf="text" class="link-text">{{ text }}</span>
        </ng-content>
      </div>
      
      <div slot="action" class="arrow">
        action
        <ng-content select="[slot=arrow]">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M7 17L17 7M17 7H7M17 7V17"/>
          </svg>
        </ng-content>
        after
      </div>
    </app-link-list-item-base>
  `,
  styles: [`
    .simple-link-item ::ng-deep .link-base {
      padding: 16px 20px;
    }

    .simple-link-item ::ng-deep .icon-container {
      width: 40px;
      height: 40px;
      margin-right: 16px;
    }

    .simple-link-item ::ng-deep .default-icon {
      width: 20px;
      height: 20px;
    }

    .simple-link-item ::ng-deep .loading-spinner {
      width: 20px;
      height: 20px;
    }

    .simple-content {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .link-text {
      font-weight: 500;
      font-size: 16px;
      line-height: 1.5;
      margin: 0;
    }

    .arrow {
      margin-left: 12px;
      color: #9ca3af;
    }

    @media (max-width: 640px) {
      .simple-link-item ::ng-deep .link-base {
        padding: 14px 16px;
      }
      
      .simple-link-item ::ng-deep .icon-container {
        width: 36px;
        height: 36px;
        margin-right: 12px;
      }
      
      .link-text {
        font-size: 15px;
      }
    }
  `]
})
export class LinkListItemComponent {
  @Input() href: string = '#';
  @Input() text: string = '';
  @Input() icon: string = '';
  @Input() loading: boolean = false;
  @Input() target: string = '_self';
}