import { Component, Input } from '@angular/core';
import { CommonModule, TemplateRef, ViewChild, AfterViewInit, ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-link-list-item-base',
  standalone: true,
  imports: [CommonModule],
  template: `
    <li class="link-item-base" [class.loading]="loading">
      <a 
        [href]="href"
        [class.disabled]="loading"
        class="link-base"
        [attr.aria-disabled]="loading"
        [attr.target]="linkTarget"
        [attr.rel]="linkTarget === '_blank' ? 'noopener noreferrer' : null"
      >
        <div *ngIf="hasIconContent || defaultIcon || loading" class="icon-container" [class.loading-icon]="loading">
          <div *ngIf="loading" class="loading-spinner"></div>
          <ng-template #iconSlot><ng-content select="[slot=icon]"></ng-content></ng-template>
          <ng-container *ngIf="!loading" [ngTemplateOutlet]="iconSlot"></ng-container>
          <div *ngIf="!loading && !hasIconContent && defaultIcon" class="default-icon" [innerHTML]="defaultIcon"></div>
        </div>
        <div class="content-area" [class.no-icon]="!hasIconContent && !defaultIcon && !loading">
          <ng-content></ng-content>
        </div>
        <div class="action-area">
          <ng-content select="[slot=action]"></ng-content>
        </div>
      </a>
    </li>
  `,
  styles: [`
    .link-item-base {
      list-style: none;
      margin: 0;
      padding: 0;
    }

    .link-base {
      display: flex;
      align-items: center;
      text-decoration: none;
      color: #374151;
      background: white;
      border: 1px solid #e5e7eb;
      border-radius: 12px;
      transition: all 0.2s ease;
      position: relative;
      overflow: hidden;
    }

    .link-base:hover:not(.disabled) {
      background: #f9fafb;
      border-color: #d1d5db;
      transform: translateY(-1px);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    }

    .link-base.disabled {
      cursor: not-allowed;
      opacity: 0.6;
    }

    .icon-container {
      display: flex;
      align-items: center;
      justify-content: center;
      background: #f3f4f6;
      border-radius: 10px;
      flex-shrink: 0;
      transition: background-color 0.2s ease;
    }

    .icon-container.loading-icon {
      background: #eff6ff;
    }

    .loading-spinner {
      border: 2px solid #e5e7eb;
      border-top: 2px solid #3b82f6;
      border-radius: 50%;
      animation: spin 1s linear infinite;
    }

    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }

    .default-icon {
      color: #6b7280;
    }

    .content-area {
      flex: 1;
      min-width: 0;
    }

    .content-area.no-icon {
      margin-left: 0;
    }

    .action-area {
      flex-shrink: 0;
      transition: all 0.2s ease;
    }

    .link-base:hover:not(.disabled) .action-area {
      transform: translateX(2px);
    }
  `]
})
export class LinkListItemBaseComponent implements AfterViewInit {
  @Input() href: string = '#';
  @Input() loading: boolean = false;
  @Input() linkTarget: string = '_self';
  @Input() defaultIcon: string = '';
  
  @ViewChild('iconSlot', { read: TemplateRef }) iconSlot!: TemplateRef<any>;
  hasIconContent = false;
  
  constructor(private cdr: ChangeDetectorRef) {}
  
  ngAfterViewInit() {
    // Check if there's any content projected into the icon slot
    this.hasIconContent = this.iconSlot.elementRef?.nativeElement?.children?.length > 0;
    this.cdr.detectChanges();
  }
}