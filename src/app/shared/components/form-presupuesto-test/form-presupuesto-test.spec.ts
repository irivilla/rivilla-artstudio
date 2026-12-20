import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormPresupuestoTest } from './form-presupuesto-test';

describe('FormPresupuestoTest', () => {
  let component: FormPresupuestoTest;
  let fixture: ComponentFixture<FormPresupuestoTest>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormPresupuestoTest]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormPresupuestoTest);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
