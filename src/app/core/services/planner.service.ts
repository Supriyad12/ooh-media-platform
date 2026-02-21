import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Inventory } from '../models/inventory.model';
import { map } from 'rxjs/operators';
@Injectable({
  providedIn: 'root'
})
export class PlannerService {

  private selectedScreensSubject = new BehaviorSubject<Inventory[]>([]);
  selectedScreens$ = this.selectedScreensSubject.asObservable();

  // Add screen to plan
  addToPlan(screen: Inventory): void {
    const current = this.selectedScreensSubject.value;

    // prevent duplicates
    const exists = current.some(item => item.id === screen.id);
    if (exists) return;

    this.selectedScreensSubject.next([...current, screen]);
  }

  // Remove screen from plan
  removeFromPlan(screenId: number): void {
    const updated = this.selectedScreensSubject.value.filter(
      item => item.id !== screenId
    );
    this.selectedScreensSubject.next(updated);
  }

  // Clear all
  clearPlan(): void {
    this.selectedScreensSubject.next([]);
  }

  // Derived calculations
  getTotalScreens(): number {
    return this.selectedScreensSubject.value.length;
  }

  getWeeklyCost(): number {
    return this.selectedScreensSubject.value
      .reduce((sum, item) => sum + item.pricePerWeek, 0);
  }

  getTotalImpressions(): number {
    return this.selectedScreensSubject.value
      .reduce((sum, item) => sum + (item.dailyTraffic * 7), 0);
  }
  totalScreens$ = this.selectedScreens$.pipe(
  map(items => items.length)
);

weeklyCost$ = this.selectedScreens$.pipe(
  map(items => items.reduce((sum, i) => sum + i.pricePerWeek, 0))
);

totalImpressions$ = this.selectedScreens$.pipe(
  map(items => items.reduce((sum, i) => sum + (i.dailyTraffic * 7), 0))
);
}