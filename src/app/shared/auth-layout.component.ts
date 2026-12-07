import { Component, inject, input } from '@angular/core';
import { AuthService } from '../core/auth.service';
import { IconComponent } from './icon.component';
import { LOGO_PATH, LogoComponent } from './logo.component';

/** Estrutura das páginas de entrada: painel de apresentação à esquerda, formulário à direita. */
@Component({
  selector: 'app-auth-layout',
  standalone: true,
  imports: [LogoComponent, IconComponent],
  template: `
    <div class="auth grid min-h-screen lg:grid-cols-[5fr_6fr]">
      <section class="relative hidden flex-col justify-between overflow-hidden bg-brand p-12 text-white lg:flex xl:p-16">
        <!-- marca d'água: o próprio ícone do logótipo, grande, a sair do canto -->
        <svg class="pointer-events-none absolute -bottom-28 -right-32 text-white opacity-[0.06]" width="640" height="640" viewBox="0 0 388 389" fill="currentColor" aria-hidden="true">
          <path fill-rule="evenodd" [attr.d]="logoPath" />
        </svg>

        <app-logo class="relative" [onDark]="true" [size]="44" />

        <div class="relative">
          <h2 class="max-w-md text-[32px] font-extrabold leading-[1.15] tracking-tight xl:text-4xl">Da entrada do carro à fatura paga.</h2>
          <p class="mt-4 max-w-md text-[15px] leading-relaxed text-brand-soft">
            Ordens de serviço, clientes, stock de peças e faturação da sua oficina num só lugar.
          </p>

          <!-- exemplo ilustrativo de uma ordem de serviço -->
          <div class="mt-10 max-w-md rounded-xl bg-white p-5 text-ink shadow-[0_28px_60px_-24px_rgba(0,0,0,0.6)]" aria-hidden="true">
            <div class="flex items-start justify-between gap-4">
              <div>
                <p class="text-sm font-bold">Ordem 0142</p>
                <p class="mt-0.5 text-[13px] text-brand-muted">Toyota Hilux · AFG 482 MC</p>
              </div>
              <span class="rounded-full bg-[#DCE8FB] px-2.5 py-1 text-xs font-semibold text-brand">Em curso</span>
            </div>

            <ol class="mt-5 grid grid-cols-4 gap-1.5 text-[11px] text-brand-muted">
              @for (s of steps; track s.label) {
                <li>
                  <span class="block h-1.5 rounded-full" [class.bg-brand]="s.done" [class.bg-slate-200]="!s.done"></span>
                  <span class="mt-1.5 block" [class.font-bold]="s.now" [class.text-ink]="s.now">{{ s.label }}</span>
                </li>
              }
            </ol>

            <dl class="mt-5 flex flex-col gap-2 border-t border-brand-line pt-4 text-[13px]">
              <div class="flex justify-between gap-4"><dt>Mudança de óleo e filtros</dt><dd class="tabular-nums">1 800 MT</dd></div>
              <div class="flex justify-between gap-4"><dt>Pastilhas de travão (2)</dt><dd class="tabular-nums">2 650 MT</dd></div>
              <div class="flex justify-between gap-4 pt-1 text-sm font-bold"><dt>Total</dt><dd class="tabular-nums">4 450 MT</dd></div>
            </dl>
          </div>
        </div>

        <p class="relative text-xs text-brand-soft">Autcar · Plataforma de gestão de oficinas</p>
      </section>

      <section class="flex items-center justify-center px-6 py-10 sm:px-10">
        <div class="w-full" [class.max-w-sm]="!wide()" [class.max-w-lg]="wide()">
          <div class="mb-10 flex justify-center lg:hidden"><app-logo [size]="40" /></div>
          @if (!auth.configured) {
            <p class="mb-6 flex gap-2.5 rounded-lg border border-amber-300 bg-amber-50 p-3 text-xs leading-relaxed text-amber-900" role="status">
              <app-icon class="mt-px shrink-0" name="alert" [size]="16" />
              <span>O Supabase ainda não está configurado. Preencha <strong>src/environments/environment.ts</strong> (veja o README) para entrar e criar contas.</span>
            </p>
          }
          <ng-content />
        </div>
      </section>
    </div>
  `,
})
export class AuthLayoutComponent {
  auth = inject(AuthService);
  /** Formulários mais longos (criar conta) usam uma coluna mais larga. */
  wide = input(false);
  readonly logoPath = LOGO_PATH;
  readonly steps = [
    { label: 'Aguardando', done: true, now: false },
    { label: 'Em curso', done: true, now: true },
    { label: 'Pronto', done: false, now: false },
    { label: 'Entregue', done: false, now: false },
  ];
}
