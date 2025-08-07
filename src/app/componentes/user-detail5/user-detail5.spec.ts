import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserDetail5 } from './user-detail5';

describe('UserDetail5', () => {
  let component: UserDetail5;
  let fixture: ComponentFixture<UserDetail5>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserDetail5]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserDetail5);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
