import { Component } from "@angular/core";
import { bootstrapApplication } from "@angular/platform-browser";
import { LinkListComponent } from "./components/link-list.component";
import { LinkListItemComponent } from "./components/link-list-item.component";
import { LinkListItemDocumentComponent } from "./components/link-list-item-document.component";
import { LinkListItemXYZComponent } from "./components/link-list-item-custom-xyz.component";

@Component({
  selector: "app-root",
  imports: [
    LinkListComponent,
    LinkListItemComponent,
    LinkListItemXYZComponent,
    LinkListItemDocumentComponent,
  ],
  template: `
    <div class="app-container">
      <header class="app-header">
        <h1>Welcome to {{ name }}!</h1>
        <p>Explore these helpful resources</p>
      </header>

      <main class="app-main">
        <app-link-list title="Getting Started">
          <app-link-list-item
            href="https://angular.dev/overview"
            text="Learn Angular Fundamentals"
            [icon]="angularIcon"
          >
          </app-link-list-item>

          <app-link-list-item
            href="https://angular.dev/tutorials"
            [icon]="tutorialIcon"
          >
            <div class="custom-content">
              <span class="link-text">Follow Interactive Tutorials</span>
              <small class="link-subtitle">Step-by-step learning path</small>
            </div>
          </app-link-list-item>

          <app-link-list-item
            href="https://angular.dev/guide"
            [icon]="guideIcon"
            [loading]="loadingStates.guide"
          >
            Read the Developer Guide
          </app-link-list-item>

          <app-link-list-item
            href="https://angular.dev/api"
            text="Browse API Reference"
            [icon]="apiIcon"
            [loading]="loadingStates.api"
          >
          </app-link-list-item>
        </app-link-list>

        <app-link-list title="Documentation & Resources">
          <app-link-list-item-document
            href="https://angular.dev/guide/components"
            [icon]="componentIcon"
            [tags]="['Components', 'Templates', 'Lifecycle']"
            [loading]="loadingStates.components"
          >
            <h3 slot="title" class="document-title">
              Angular Components Guide
            </h3>
            <p slot="description" class="document-description">
              Learn how to build and use components in Angular applications with
              detailed examples and best practices.
            </p>
          </app-link-list-item-document>

          <app-link-list-item-document
            href="https://angular.dev/guide/routing"
            title="Angular Router Documentation"
            description="Complete guide to routing and navigation in Angular applications including lazy loading and guards."
            [icon]="routerIcon"
            type="Documentation"
            [tags]="['Routing', 'Navigation', 'Guards']"
          >
          </app-link-list-item-document>

          <app-link-list-item-document
            href="https://angular.dev/guide/forms"
            [icon]="formsIcon"
            [tags]="['Forms', 'Validation', 'Reactive']"
            [loading]="loadingStates.forms"
          >
            <h3 slot="title" class="document-title">
              Reactive Forms in Angular
              <span class="title-badge">Advanced</span>
            </h3>
            <div slot="description">
              <p class="document-description">
                Master reactive forms with validation, dynamic controls, and
                advanced form handling techniques.
              </p>
              <div class="description-meta">
                <span>⏱️ 45 min read</span>
                <span>📊 Intermediate</span>
              </div>
            </div>
            <span slot="meta" class="document-type">Tutorial</span>
          </app-link-list-item-document>
        </app-link-list>

        <app-link-list title="Community & Tools">
          <app-link-list-item
            href="https://github.com/angular/angular"
            text="Angular on GitHub"
            [icon]="githubIcon"
          >
          For real for real
          </app-link-list-item>

          <app-link-list-item
            href="https://angular.dev/cli"
            text="Angular CLI Documentation"
            [icon]="cliIcon"
          >
          </app-link-list-item>

          <app-link-list-item-custom-xyz href="https://angular.dev/cli">
            My Name is
          </app-link-list-item-custom-xyz>
        </app-link-list>
      </main>

      <button class="demo-button" (click)="toggleLoading()">
        Toggle Loading States
      </button>
    </div>
  `,
  styles: [
    `
      .app-container {
        min-height: 100vh;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        padding: 40px 20px;
        display: flex;
        flex-direction: column;
        align-items: center;
      }

      .app-header {
        text-align: center;
        margin-bottom: 48px;
        color: white;
      }

      .app-header h1 {
        font-size: 48px;
        font-weight: 800;
        margin: 0 0 12px 0;
        text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
      }

      .app-header p {
        font-size: 18px;
        margin: 0;
        opacity: 0.9;
      }

      .app-main {
        display: flex;
        flex-direction: column;
        gap: 40px;
        width: 100%;
        max-width: 800px;
      }

      .demo-button {
        margin-top: 32px;
        padding: 12px 24px;
        background: white;
        color: #667eea;
        border: none;
        border-radius: 8px;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.2s ease;
      }

      .demo-button:hover {
        transform: translateY(-2px);
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
      }

      .custom-content {
        display: flex;
        flex-direction: column;
        gap: 2px;
      }

      .link-subtitle {
        color: #6b7280;
        font-size: 13px;
        font-weight: 400;
      }

      .custom-badge {
        font-size: 10px;
        font-weight: 600;
        color: #059669;
        background: #d1fae5;
        padding: 2px 6px;
        border-radius: 4px;
        text-transform: uppercase;
        letter-spacing: 0.5px;
      }

      .title-badge {
        font-size: 11px;
        font-weight: 500;
        color: #dc2626;
        background: #fef2f2;
        padding: 2px 6px;
        border-radius: 4px;
        margin-left: 8px;
        text-transform: uppercase;
      }

      .description-meta {
        display: flex;
        gap: 12px;
        margin-top: 8px;
        font-size: 12px;
        color: #6b7280;
      }

      @media (max-width: 768px) {
        .app-container {
          padding: 20px 16px;
        }

        .app-header h1 {
          font-size: 36px;
        }

        .app-main {
          gap: 32px;
        }
      }
    `,
  ],
})
export class App {
  name = "Angular";

  loadingStates = {
    guide: false,
    api: false,
    components: true,
    forms: false,
  };

  // SVG icons as strings
  angularIcon = `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L2 7v10c0 5.55 3.84 10 9 11 1.09-.21 2.28-.71 3-1.28.72.57 1.91 1.07 3 1.28 5.16-1 9-5.45 9-11V7l-10-5z"/></svg>`;

  tutorialIcon = `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/></svg>`;

  guideIcon = `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>`;

  apiIcon = `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14,12H10V10H14M14,16H10V14H14M20,8H17.19C16.74,7.22 16.12,6.55 15.37,6.04L17,4.41L15.59,3L13.42,5.17C12.96,5.06 12.5,5 12,5C11.5,5 11.04,5.06 10.59,5.17L8.41,3L7,4.41L8.62,6.04C7.88,6.55 7.26,7.22 6.81,8H4V10H6.09C6.04,10.33 6,10.66 6,11V12H4V14H6V15C6,15.34 6.04,15.67 6.09,16H4V18H6.81C7.85,19.79 9.78,21 12,21C14.22,21 16.15,19.79 17.19,18H20V16H17.91C17.96,15.67 18,15.34 18,15V14H20V12H18V11C18,10.66 17.96,10.33 17.91,10H20V8Z"/></svg>`;

  githubIcon = `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12,2A10,10 0 0,0 2,12C2,16.42 4.87,20.17 8.84,21.5C9.34,21.58 9.5,21.27 9.5,21C9.5,20.77 9.5,20.14 9.5,19.31C6.73,19.91 6.14,17.97 6.14,17.97C5.68,16.81 5.03,16.5 5.03,16.5C4.12,15.88 5.1,15.9 5.1,15.9C6.1,15.97 6.63,16.93 6.63,16.93C7.5,18.45 8.97,18 9.54,17.76C9.63,17.11 9.89,16.67 10.17,16.42C7.95,16.17 5.62,15.31 5.62,11.5C5.62,10.39 6,9.5 6.65,8.79C6.55,8.54 6.2,7.5 6.75,6.15C6.75,6.15 7.59,5.88 9.5,7.17C10.29,6.95 11.15,6.84 12,6.84C12.85,6.84 13.71,6.95 14.5,7.17C16.41,5.88 17.25,6.15 17.25,6.15C17.8,7.5 17.45,8.54 17.35,8.79C18,9.5 18.38,10.39 18.38,11.5C18.38,15.32 16.04,16.16 13.81,16.41C14.17,16.72 14.5,17.33 14.5,18.26C14.5,19.6 14.5,20.68 14.5,21C14.5,21.27 14.66,21.59 15.17,21.5C19.14,20.16 22,16.42 22,12A10,10 0 0,0 12,2Z"/></svg>`;

  cliIcon = `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20,19V7H4V19H20M20,3A2,2 0 0,1 22,5V19A2,2 0 0,1 20,21H4A2,2 0 0,1 2,19V5C2,3.89 2.9,3 4,3H20M13,17V15H18V17H13M9.58,13L5.57,9H8.4L11.7,12.3C12.09,12.69 12.09,13.33 11.7,13.72L8.42,17H5.59L9.58,13Z"/></svg>`;

  componentIcon = `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12,18.26C16.88,18.26 20.84,16.88 23.06,14.66L20.66,12.26C19.11,13.81 15.8,14.76 12,14.76C8.2,14.76 4.89,13.81 3.34,12.26L0.94,14.66C3.16,16.88 7.12,18.26 12,18.26M12,5.74C7.12,5.74 3.16,7.12 0.94,9.34L3.34,11.74C4.89,10.19 8.2,9.24 12,9.24C15.8,9.24 19.11,10.19 20.66,11.74L23.06,9.34C20.84,7.12 16.88,5.74 12,5.74M12,1L21,5V7L12,12L3,7V5L12,1Z"/></svg>`;

  routerIcon = `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M21,16V4H3V16H21M21,2A2,2 0 0,1 23,4V16A2,2 0 0,1 21,18H3A2,2 0 0,1 1,16V4A2,2 0 0,1 3,2H21M10.5,6L16.5,12L10.5,18V15H6V9H10.5V6Z"/></svg>`;

  formsIcon = `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z"/></svg>`;

  toggleLoading() {
    this.loadingStates.guide = !this.loadingStates.guide;
    this.loadingStates.api = !this.loadingStates.api;
    this.loadingStates.components = !this.loadingStates.components;
    this.loadingStates.forms = !this.loadingStates.forms;
  }
}

bootstrapApplication(App);
