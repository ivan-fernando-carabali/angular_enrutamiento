import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductCatalog3 } from './product-catalog3';

describe('ProductCatalog3', () => {
  let component: ProductCatalog3;
  let fixture: ComponentFixture<ProductCatalog3>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductCatalog3]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProductCatalog3);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
