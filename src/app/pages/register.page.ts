import { Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, ValidatorFn, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../core/auth.service';
import { AuthLayoutComponent } from '../shared/auth-layout.component';
import { IconComponent } from '../shared/icon.component';
import { GoogleButtonComponent } from '../shared/google-button.component';
import { PasswordFieldComponent } from '../shared/password-field.component';
import { DigitsOnlyDirective } from '../shared/digits-only.directive';

const passwordsMatch: ValidatorFn = (group) =>
  group.get('password')?.value === group.get('confirm')?.value ? null : { mismatch: true };

@Component({
  selector: 'app-register-page',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, AuthLayoutComponent, PasswordFieldComponent, GoogleButtonComponent, DigitsOnlyDirective, IconComponent],
  template: `
    <app-auth-layout [wide]="true">
      @if (sentTo()) {
        <span class="grid h-12 w-12 place-items-center rounded-full bg-[#DCE8FB] text-brand"><app-icon name="mail" [size]="22" /></span>
        <h1 class="h1 mt-5">Verifique o seu email</h1>
        <p class="mt-3 text-[15px] leading-relaxed text-brand-muted">
          Enviámos uma ligação de confirmação para <strong class="text-ink">{{ sentTo() }}</strong>. Abra-a para ativar a conta e depois entre na plataforma. Veja também o lixo eletrónico.
        </p>
        <a routerLink="/entrar" class="btn-dark mt-8 w-full">Ir para Entrar</a>
      } @else {
        <h1 class="h1">Criar conta</h1>
        <p class="mt-2 text-[15px] text-brand-muted">Registe a sua oficina em poucos minutos.</p>

        <form class="mt-8 grid gap-x-4 gap-y-5 sm:grid-cols-2" [formGroup]="form" (ngSubmit)="submit()" novalidate>
          <div>
            <label class="lbl">
              Nome
              <span class="fld has-i">
                <app-icon class="fld-i" name="user" [size]="18" />
                <input class="inp" type="text" formControlName="name" autocomplete="name" />
              </span>
            </label>
            @if (form.controls.name.touched && form.controls.name.invalid) { <p class="err-d">Indique o seu nome.</p> }
          </div>
          <div>
            <label class="lbl">
              Nome da oficina
              <span class="fld has-i">
                <app-icon class="fld-i" name="garage" [size]="18" />
                <input class="inp" type="text" formControlName="workshop" autocomplete="organization" />
              </span>
            </label>
            @if (form.controls.workshop.touched && form.controls.workshop.invalid) { <p class="err-d">Indique o nome da oficina.</p> }
          </div>
          <div>
            <label class="lbl">
              Email
              <span class="fld has-i">
                <app-icon class="fld-i" name="mail" [size]="18" />
                <input class="inp" type="email" formControlName="email" autocomplete="email" placeholder="nome@oficina.co.mz" />
              </span>
            </label>
            @if (form.controls.email.touched && form.controls.email.invalid) { <p class="err-d">Indique um email válido.</p> }
          </div>
          <div>
            <label class="lbl">
              Número de telemóvel
              <span class="fld has-i">
                <app-icon class="fld-i" name="phone" [size]="18" />
                <input class="inp" type="tel" appDigitsOnly formControlName="phone" autocomplete="tel" inputmode="numeric" placeholder="84 123 4567" />
              </span>
            </label>
            @if (form.controls.phone.touched && form.controls.phone.invalid) { <p class="err-d">O telemóvel deve ter 9 dígitos.</p> }
          </div>
          <div>
            <app-password-field label="Palavra-passe" [control]="form.controls.password" autocomplete="new-password" />
            @if (form.controls.password.touched && form.controls.password.invalid) { <p class="err-d">Use pelo menos 6 caracteres.</p> }
          </div>
          <div>
            <app-password-field label="Confirmar palavra-passe" [control]="form.controls.confirm" autocomplete="new-password" />
            @if (form.controls.confirm.touched && form.hasError('mismatch')) { <p class="err-d">As palavras-passe não coincidem.</p> }
          </div>

          @if (strength; as st) {
            <div class="sm:col-span-2" aria-live="polite">
              <div class="grid grid-cols-4 gap-1.5" aria-hidden="true">
                @for (i of [1, 2, 3, 4]; track i) {
                  <span class="h-1.5 rounded-full" [class.bg-slate-200]="i > st.score" [class.bg-brand]="i <= st.score"></span>
                }
              </div>
              <p class="mt-1.5 text-xs text-brand-muted">Força da palavra-passe: <strong class="text-ink">{{ st.label }}</strong></p>
            </div>
          }

          <div class="sm:col-span-2">
            <label class="flex min-h-11 items-center gap-2.5 text-[13px]">
              <input type="checkbox" class="h-[18px] w-[18px] shrink-0 accent-[#0B1F3A]" formControlName="terms" />
              Li e aceito os Termos de Uso e a Política de Privacidade.
            </label>
            @if (form.controls.terms.touched && form.controls.terms.invalid) { <p class="err-d">Aceite os termos para continuar.</p> }
          </div>
          @if (error()) {
            <p class="err-d rounded-lg border border-red-200 bg-red-50 px-3 py-2 sm:col-span-2" role="alert">{{ error() }}</p>
          }
          <button type="submit" class="btn-dark w-full sm:col-span-2" [disabled]="busy()">
            @if (busy()) {
              <svg class="animate-spin motion-reduce:animate-none" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M12 3a9 9 0 1 0 9 9" /></svg>
            }
            {{ busy() ? 'A criar conta…' : 'Criar conta' }}
          </button>
        </form>

        <div class="my-6 flex items-center gap-3 text-xs text-brand-muted" aria-hidden="true">
          <span class="h-px flex-1 bg-brand-line"></span>ou<span class="h-px flex-1 bg-brand-line"></span>
        </div>
        <app-google-button [busy]="googleBusy()" (pressed)="google()" />

        <p class="mt-8 text-center text-sm text-brand-muted">
          Já tem conta? <a routerLink="/entrar" class="font-semibold text-brand hover:underline">Entrar</a>
        </p>
      }
    </app-auth-layout>
  `,
})
export class RegisterPage {
  private fb = inject(NonNullableFormBuilder);
  private auth = inject(AuthService);
  private router = inject(Router);
  error = signal('');
  busy = signal(false);
  googleBusy = signal(false);
  sentTo = signal('');

  form = this.fb.group(
    {
      name: ['', Validators.required],
      workshop: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern(/^[0-9]{9}$/)]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirm: ['', Validators.required],
      terms: [false, Validators.requiredTrue],
    },
    { validators: [passwordsMatch] },
  );

  /** Indicador informativo da força da palavra-passe; a regra obrigatória continua a ser 6+ caracteres. */
  get strength(): { score: number; label: string } | null {
    const v = this.form.controls.password.value;
    if (!v) return null;
    const score = Math.max(
      1,
      (v.length >= 8 ? 1 : 0) + (/[a-z]/.test(v) && /[A-Z]/.test(v) ? 1 : 0) + (/\d/.test(v) ? 1 : 0) + (/[^A-Za-z0-9]/.test(v) ? 1 : 0),
    );
    return { score, label: ['Fraca', 'Razoável', 'Boa', 'Forte'][score - 1] };
  }

  async submit(): Promise<void> {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const { name, workshop, email, phone, password } = this.form.getRawValue();
    this.busy.set(true);
    this.error.set('');
    const r = await this.auth.register({ name, workshop, email, phone, password });
    this.busy.set(false);
    if (!r.ok) this.error.set(r.error);
    else if (r.needsConfirmation) this.sentTo.set(email.trim());
    else this.router.navigateByUrl('/painel');
  }

  async google(): Promise<void> {
    this.error.set('');
    this.googleBusy.set(true);
    const r = await this.auth.loginWithGoogle();
    if (!r.ok) {
      this.googleBusy.set(false);
      this.error.set(r.error);
    }
  }
}
