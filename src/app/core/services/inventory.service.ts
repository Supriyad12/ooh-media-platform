import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Inventory } from '../models/inventory.model';

@Injectable({
  providedIn: 'root'
})
export class InventoryService {

  private inventoryData: Inventory[] = [
    {
      id: 1,
      locationName: 'MG Road Junction',
      city: 'Mumbai',
      mediaType: 'OOH',
      size: '20x10 ft',
      dailyTraffic: 15000,
      pricePerWeek: 50000
    },
    {
      id: 2,
      locationName: 'Cyber City Digital Screen',
      city: 'Pune',
      mediaType: 'DOOH',
      size: 'LED 12x8 ft',
      dailyTraffic: 22000,
      pricePerWeek: 75000
    },
    {
      id: 3,
      locationName: 'Airport Highway Billboard',
      city: 'Delhi',
      mediaType: 'OOH',
      size: '40x20 ft',
      dailyTraffic: 30000,
      pricePerWeek: 120000
    },
    {
      id: 4,
      locationName: 'Metro Station Screen',
      city: 'Bangalore',
      mediaType: 'DOOH',
      size: 'LED Vertical',
      dailyTraffic: 18000,
      pricePerWeek: 65000
    }
  ];

  getInventory(): Observable<Inventory[]> {
    return of(this.inventoryData);
  }
}