import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Counselor } from './counselor';

describe('Counselor', () => {
  let component: Counselor;
  let fixture: ComponentFixture<Counselor>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Counselor]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Counselor);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
