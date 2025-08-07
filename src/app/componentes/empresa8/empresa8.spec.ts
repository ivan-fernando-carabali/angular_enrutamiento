import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Empresa8 } from './empresa8';

describe('Empresa8', () => {
  let component: Empresa8;
  let fixture: ComponentFixture<Empresa8>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Empresa8]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Empresa8);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
