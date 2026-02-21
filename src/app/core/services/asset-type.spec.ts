import { TestBed } from '@angular/core/testing';

import { AssetType } from './asset-type';

describe('AssetType', () => {
  let service: AssetType;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AssetType);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
