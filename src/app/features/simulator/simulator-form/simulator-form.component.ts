import { Component, inject } from '@angular/core';
import { SimulatorStore } from '../simulator.store';
import { SegmentedComponent, SegmentOption } from '../../../shared/segmented.component';
import { NumberFieldComponent } from '../../../shared/number-field.component';
import { CURRENCIES } from '../../../core/default.data';
import { Currency, VehicleType } from '../../../core/models';
import { AgeKey } from '../../../core/vehicles';

@Component({
  selector: 'app-simulator-form',
  imports: [SegmentedComponent, NumberFieldComponent],
  templateUrl: './simulator-form.component.html',
  styleUrl: './simulator-form.component.css',
})
export class SimulatorFormComponent {
  readonly store = inject(SimulatorStore);
  readonly ages: readonly SegmentOption<AgeKey>[] = [
    { value: 'u1', label: '< 1 an' },
    { value: 'u2', label: '< 2 ans' },
    { value: 'u3', label: '< 3 ans' },
  ];
  readonly types: readonly SegmentOption<VehicleType>[] = [
    { value: 'occ', label: 'Occasion < 3 ans' },
    { value: 'neuf', label: 'Neuf' },
  ];
  readonly currencies: readonly SegmentOption<Currency>[] = CURRENCIES.map((c) => ({ value: c, label: c }));
  
  onLine(e: Event) {
    const code = (e.target as HTMLSelectElement).value;
    const l = this.store.tariff.find((t) => t.code === code);
    if (l) this.store.selectLine(l);
  }
}
