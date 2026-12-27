import { Component, computed, input } from '@angular/core';

// Para añadir una flor nueva: sube la imagen a assets/img/deco/ y añade una línea aquí
const FLOWERS = {
  double: 'assets/img/deco/flor1_doble.webp',
  single: 'assets/img/deco/flor1.webp',
  single2: 'assets/img/deco/flor2.webp'
} as const;

export type DecoFlower = keyof typeof FLOWERS;

@Component({
  selector: 'app-deco-divider',
  templateUrl: './deco-divider.html',
  styleUrl: './deco-divider.scss'
})
export class DecoDivider {
  flower = input<DecoFlower>('double');

  src = computed(() => FLOWERS[this.flower()]);
}