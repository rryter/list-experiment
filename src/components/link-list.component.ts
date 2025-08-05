import { Component, Input } from "@angular/core";
import { CommonModule } from "@angular/common";

@Component({
  selector: "app-link-list",
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="link-list-container">
      <h2 *ngIf="title" class="list-title">{{ title }}</h2>
      <ul class="link-list">
        <ng-content></ng-content>
      </ul>
    </div>
  `,
  styles: [
    `
      .link-list-container {
        width: 100%;
        max-width: 600px;
      }

      .list-title {
        font-size: 24px;
        font-weight: 700;
        color: #111827;
        margin: 0 0 24px 0;
        line-height: 1.3;
      }

      .link-list {
        list-style: none;
        margin: 0;
        padding: 0;
        display: flex;
        flex-direction: column;
        gap: 12px;
      }

      @media (max-width: 640px) {
        .link-list-container {
          max-width: 100%;
        }

        .list-title {
          font-size: 20px;
          margin-bottom: 20px;
        }

        .link-list {
          gap: 8px;
        }
      }
    `,
  ],
})
export class LinkListComponent {
  @Input() title: string = "";
}
