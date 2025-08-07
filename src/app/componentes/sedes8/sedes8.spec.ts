import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Sedes8 } from './sedes8';

describe('Sedes8', () => {
  let component: Sedes8;
  let fixture: ComponentFixture<Sedes8>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Sedes8]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Sedes8);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
