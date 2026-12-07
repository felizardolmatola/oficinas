import { Component, input, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { IconComponent } from './icon.component';

@Component({
  selector: 'app-password-field',
  standalone: true,
  imports: [ReactiveFormsModule, IconComponent],
  template: `
    <label class="lbl">
      {{ label() }}
      <span class="fld has-i">
        <app-icon class="fld-i" name="lock" [size]="18" />
        <input class="inp pr-12" [type]="visible() ? 'text' : 'password'" [formControl]="control()" [autocomplete]="autocomplete()" />
        <button
          type="button"
          class="absolute right-1 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-md text-brand-muted hover:text-brand"
          [attr.aria-label]="visible() ? 'Ocultar palavra-passe' : 'Mostrar palavra-passe'"
          [attr.aria-pressed]="visible()"
          (click)="visible.set(!visible())"
        >
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
            <circle cx="12" cy="12" r="3" />
            @if (!visible()) {
              <path d="M3 3l18 18" />
            }
          </svg>
        </button>
      </span>
    </label>
  `,
})
export class PasswordFieldComponent {
  label = input.required<string>();
  control = input.required<FormControl<string>>();
  autocomplete = input('off');
  visible = signal(false);
}
