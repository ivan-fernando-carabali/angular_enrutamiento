import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetalleVehiculo7 } from './detalle-vehiculo7';

describe('DetalleVehiculo7', () => {
  let component: DetalleVehiculo7;
  let fixture: ComponentFixture<DetalleVehiculo7>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetalleVehiculo7]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DetalleVehiculo7);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
