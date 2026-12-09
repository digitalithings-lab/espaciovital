import { ChangeDetectionStrategy, Component, input } from '@angular/core';

// Logotipo de EspacioVital: el arco (espacio seguro) y una persona hecha de dos hojas que crecen.
// El símbolo va en SVG en línea para que use los colores del tema; el nombre es texto real (bueno para SEO).
@Component({
  selector: 'app-logo',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'inline-flex items-center gap-2.5' },
  template: `
    <img
      src="/brand/isotipo.png"
      [attr.width]="size()"
      [attr.height]="size()"
      alt=""
      aria-hidden="true"
      class="shrink-0 object-contain"
      [class]="inverse() ? 'rounded-lg bg-white/95 p-1' : ''"
    />
    @if (withName()) {
      <span class="leading-none">
        <span class="block font-display text-[1.35rem] tracking-tight" [class]="inverse() ? 'text-white' : 'text-ink'">
          <span class="font-semibold">Espacio</span><span class="font-extrabold" [class]="inverse() ? 'text-[#f0a8c8]' : 'text-forest-500'">Vital</span>
        </span>
        @if (tagline()) {
          <span class="mt-1 block text-[0.6rem] font-bold tracking-[0.2em] uppercase" [class]="inverse() ? 'text-white/70' : 'text-muted'">
            Psicología · Bienestar emocional
          </span>
        }
      </span>
    }
  `,
})
export class Logo {
  readonly size = input(40);
  readonly withName = input(true);
  readonly tagline = input(false);
  readonly inverse = input(false);
}
