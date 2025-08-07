import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserList5 } from './user-list5';

describe('UserList5', () => {
  let component: UserList5;
  let fixture: ComponentFixture<UserList5>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserList5]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserList5);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
