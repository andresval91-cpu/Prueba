import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MutantCheckerComponent } from './mutant-checker';

describe('MutantCheckerComponent', () => {
  let component: MutantCheckerComponent;
  let fixture: ComponentFixture<MutantCheckerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MutantCheckerComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MutantCheckerComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
