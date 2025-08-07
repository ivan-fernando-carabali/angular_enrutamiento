import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserList4 } from './user-list4';

describe('UserList4', () => {
  let component: UserList4;
  let fixture: ComponentFixture<UserList4>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserList4]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserList4);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
