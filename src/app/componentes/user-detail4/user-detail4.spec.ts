import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserDetail4 } from './user-detail4';

describe('UserDetail4', () => {
  let component: UserDetail4;
  let fixture: ComponentFixture<UserDetail4>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserDetail4]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserDetail4);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
