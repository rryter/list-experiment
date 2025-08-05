import { Component, Input } from "@angular/core";
import { CommonModule } from "@angular/common";
import { LinkListItemBaseComponent } from "./link-list-item-base.component";

@Component({
  selector: "app-link-list-item-document",
  standalone: true,
  imports: [CommonModule, LinkListItemBaseComponent],
  template: `
    <app-link-list-item-base
      [href]="href"
      [loading]="loading"
      [linkTarget]="linkTarget"
      [defaultIcon]="icon"
      class="document-link-item"
    >
      <ng-content select="[slot=icon]" slot="icon"></ng-content>

      <div class="document-content">
        <div class="document-header">
          <div class="document-info">
            <ng-content select="[slot=title]">
              <h3 *ngIf="title" class="document-title">{{ title }}</h3>
            </ng-content>
            <ng-content select="[slot=description]">
              <p *ngIf="description" class="document-description">
                {{ description }}
              </p>
            </ng-content>
          </div>
          <div class="document-meta">
            <ng-content select="[slot=meta]">
              <span *ngIf="type" class="document-type">{{ type }}</span>
            </ng-content>
          </div>
        </div>
        <ng-content select="[slot=tags]">
          <div *ngIf="tags && tags.length > 0" class="document-tags">
            <span *ngFor="let tag of tags" class="tag">{{ tag }}</span>
          </div>
        </ng-content>
      </div>

      <div slot="action" class="external-icon">
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
        >
          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
          <polyline points="15,3 21,3 21,9" />
          <line x1="10" y1="14" x2="21" y2="3" />
        </svg>
      </div>
    </app-link-list-item-base>
  `,
  styles: [
    `
      .document-link-item ::ng-deep .link-base {
        padding: 20px;
        border-radius: 16px;
        align-items: flex-start;
      }

      .document-link-item ::ng-deep .link-base::before {
        content: "";
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        height: 4px;
        background: linear-gradient(90deg, #3b82f6, #8b5cf6);
        transform: scaleX(0);
        transform-origin: left;
        transition: transform 0.3s ease;
      }

      .document-link-item ::ng-deep .link-base:hover:not(.disabled)::before {
        transform: scaleX(1);
      }

      .document-link-item ::ng-deep .link-base:hover:not(.disabled) {
        background: #f8fafc;
        border-color: #cbd5e1;
        transform: translateY(-2px);
        box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
      }

      .document-link-item ::ng-deep .icon-container {
        width: 48px;
        height: 48px;
        margin-right: 16px;
        background: linear-gradient(135deg, #f3f4f6, #e5e7eb);
        border-radius: 12px;
      }

      .document-link-item ::ng-deep .icon-container.loading-icon {
        background: linear-gradient(135deg, #eff6ff, #dbeafe);
      }

      .document-link-item ::ng-deep .default-icon {
        width: 24px;
        height: 24px;
        font-size: 20px;
      }

      .document-link-item ::ng-deep .loading-spinner {
        width: 24px;
        height: 24px;
      }

      .document-content {
        width: 100%;
      }

      .document-header {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        margin-bottom: 12px;
      }

      .document-info {
        flex: 1;
        min-width: 0;
      }

      .document-title {
        font-size: 18px;
        font-weight: 600;
        color: #111827;
        margin: 0 0 4px 0;
        line-height: 1.4;
      }

      .document-description {
        font-size: 14px;
        color: #6b7280;
        margin: 0;
        line-height: 1.5;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
      }

      .document-meta {
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        gap: 8px;
        flex-shrink: 0;
        margin-left: 16px;
      }

      .document-type {
        font-size: 12px;
        font-weight: 500;
        color: #6b7280;
        background: #f3f4f6;
        padding: 4px 8px;
        border-radius: 6px;
        text-transform: uppercase;
        letter-spacing: 0.5px;
      }

      .document-tags {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
      }

      .tag {
        font-size: 11px;
        font-weight: 500;
        color: #3b82f6;
        background: #eff6ff;
        padding: 3px 8px;
        border-radius: 12px;
        border: 1px solid #dbeafe;
      }

      .external-icon {
        color: #9ca3af;
        margin-left: 12px;
      }

      .document-link-item
        ::ng-deep
        .link-base:hover:not(.disabled)
        .external-icon {
        color: #6b7280;
        transform: translateX(2px) translateY(-2px);
      }

      @media (max-width: 640px) {
        .document-link-item ::ng-deep .link-base {
          padding: 16px;
        }

        .document-link-item ::ng-deep .icon-container {
          width: 40px;
          height: 40px;
          margin-right: 12px;
        }

        .document-link-item ::ng-deep .default-icon {
          width: 20px;
          height: 20px;
        }

        .document-title {
          font-size: 16px;
        }

        .document-description {
          font-size: 13px;
        }

        .document-meta {
          align-items: flex-start;
          margin-left: 8px;
        }
      }
    `,
  ],
})
export class LinkListItemDocumentComponent {
  @Input() href: string = "#";
  @Input() title: string = "";
  @Input() description: string = "";
  @Input() icon: string = "";
  @Input() type: string = "";
  @Input() tags: string[] = [];
  @Input() loading: boolean = false;
  @Input("target") linkTarget: string = "_blank";
}
