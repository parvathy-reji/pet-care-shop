import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Scard } from './scard';

describe('Scard', () => {
  let component: Scard;
  let fixture: ComponentFixture<Scard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Scard],
    }).compileComponents();

    fixture = TestBed.createComponent(Scard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
