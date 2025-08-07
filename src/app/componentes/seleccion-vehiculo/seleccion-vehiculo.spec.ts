import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SeleccionVehiculo } from './seleccion-vehiculo';

describe('SeleccionVehiculo', () => {
  let component: SeleccionVehiculo;
  let fixture: ComponentFixture<SeleccionVehiculo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SeleccionVehiculo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SeleccionVehiculo);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
