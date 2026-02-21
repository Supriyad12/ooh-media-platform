import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder } from '@angular/forms';
import { combineLatest, Observable } from 'rxjs';
import { startWith, map } from 'rxjs/operators';

import { Inventory } from '../../../core/models/inventory.model';
import { InventoryService } from '../../../core/services/inventory.service';
import { PlannerService } from '../../../core/services/planner.service';

@Component({
  selector: 'app-campaign-planner',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './campaign-planner.html',
  styleUrl : './campaign-planner.scss'
})
export class CampaignPlanner implements OnInit {
  totalScreens$!: Observable<number>;
  weeklyCost$!: Observable<number>;
  totalImpressions$!: Observable<number>;
  filterForm!: ReturnType<FormBuilder['group']>;
  inventory$!: Observable<Inventory[]>;
  filteredInventory$!: Observable<Inventory[]>;

 constructor(
  private fb: FormBuilder,
  private inventoryService: InventoryService,
  private plannerService: PlannerService
) {
  this.filterForm = this.fb.group({
    city: [''],
    mediaType: [''],
    minBudget: [null],
    maxBudget: [null],
    minTraffic: [null],
    maxTraffic: [null],
    search: ['']
  });

  this.totalScreens$ = this.plannerService.totalScreens$;
  this.weeklyCost$ = this.plannerService.weeklyCost$;
  this.totalImpressions$ = this.plannerService.totalImpressions$;
}
  ngOnInit(): void {
    this.inventory$ = this.inventoryService.getInventory();

    this.filteredInventory$ = combineLatest([
      this.inventory$,
      this.filterForm.valueChanges.pipe(
        startWith(this.filterForm.value)
      )
    ]).pipe(
      map(([inventory, filters]) => {
        return inventory.filter(item => (
          (!filters.city || item.city === filters.city) &&
          (!filters.mediaType || item.mediaType === filters.mediaType) &&
          (!filters.minBudget || item.pricePerWeek >= filters.minBudget) &&
          (!filters.maxBudget || item.pricePerWeek <= filters.maxBudget) &&
          (!filters.minTraffic || item.dailyTraffic >= filters.minTraffic) &&
          (!filters.maxTraffic || item.dailyTraffic <= filters.maxTraffic) &&
          (!filters.search ||
            item.locationName
              .toLowerCase()
              .includes(filters.search!.toLowerCase()))
        ));
      })
    );
  }

  addToPlan(item: Inventory): void {
    this.plannerService.addToPlan(item);
  }

  trackById(index: number, item: Inventory): number {
    return item.id;
  }

}