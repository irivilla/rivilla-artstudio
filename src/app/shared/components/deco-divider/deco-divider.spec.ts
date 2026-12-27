import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DecoDivider } from './deco-divider';

describe('DecoDivider', () => {
  let component: DecoDivider;
  let fixture: ComponentFixture<DecoDivider>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DecoDivider]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DecoDivider);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
