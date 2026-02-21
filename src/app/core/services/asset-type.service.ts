import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { AssetType } from '../models/asset-type.model';

@Injectable({
  providedIn: 'root'
})
export class AssetTypeService {

  getAssetTypes(): Observable<AssetType[]> {
    return of([
      {
        id: 1,
        code: 'LOCATION_PHOTO',
        label: 'Location Photo',
        isRequired: true
      },
      {
        id: 2,
        code: 'OWNER_ID',
        label: 'Owner ID Proof',
        isRequired: true
      },
      {
        id: 3,
        code: 'GOV_PERMIT',
        label: 'Government Permit',
        isRequired: false
      }
    ]);
  }
}