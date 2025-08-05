import {
  Component,
  Input,
  ContentChildren,
  ElementRef,
  QueryList,
  AfterContentInit,
  ChangeDetectorRef,
} from "@angular/core";
import { CommonModule } from "@angular/common";

@Component({
  selector: "app-link-list-item-base",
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
        <div *ngIf="loading" class="loading-spinner"></div>
        <ng-content *ngIf="!loading" select="[slot=icon]"></ng-content>
        <div
          *ngIf="!loading && !hasIconContent && defaultIcon"
          class="default-icon"
          [innerHTML]="defaultIcon"
        ></div>

        <div
          class="content-area"
          [class.no-icon]="!hasIconContent && !defaultIcon && !loading"
        >
          <ng-content></ng-content>
        </div>
        <div class="action-area">
          <ng-content select="[slot=action]">
            <svg
              slot="arrow"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
            >
              <path d="M9 18l6-6-6-6" />
            </svg>
          </ng-content>
        </div>
      </a>
    </li>
  `,
  styles: [
    `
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
        padding: 16px;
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
        width: 48px;
        height: 48px;
        background: #f3f4f6;
        border-radius: 10px;
        margin-right: 16px;
        flex-shrink: 0;
        transition: background-color 0.2s ease;
      }

      .icon-container.loading-icon {
        background: #eff6ff;
      }

      .loading-spinner {
        width: 20px;
        height: 20px;
        border: 2px solid #e5e7eb;
        border-top: 2px solid #3b82f6;
        border-radius: 50%;
        animation: spin 1s linear infinite;
      }

      @keyframes spin {
        0% {
          transform: rotate(0deg);
        }
        100% {
          transform: rotate(360deg);
        }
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
        margin-left: 16px;
        flex-shrink: 0;
        transition: all 0.2s ease;
      }

      .link-base:hover:not(.disabled) .action-area {
        transform: translateX(2px);
      }
    `,
  ],
})
export class LinkListItemBaseComponent implements AfterContentInit {
  @Input() href: string = "#";
  @Input() loading: boolean = false;
  @Input() linkTarget: string = "_self";
  @Input() defaultIcon: string = "";

  @ContentChildren("[slot=icon]", { read: ElementRef })
  projectedIconElements!: QueryList<ElementRef>;

  hasIconContent: boolean = false;

  constructor(private cdr: ChangeDetectorRef) {}

  ngAfterContentInit() {
    this.hasIconContent = (this.projectedIconElements?.length ?? 0) > 0;
    this.cdr.detectChanges();
  }
}
