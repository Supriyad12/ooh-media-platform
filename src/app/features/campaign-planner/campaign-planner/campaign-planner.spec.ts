import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CampaignPlanner } from './campaign-planner';

describe('CampaignPlanner', () => {
  let component: CampaignPlanner;
  let fixture: ComponentFixture<CampaignPlanner>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CampaignPlanner]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CampaignPlanner);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
