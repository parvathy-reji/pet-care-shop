import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Fcard } from './fcard';

describe('Fcard', () => {
  let component: Fcard;
  let fixture: ComponentFixture<Fcard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Fcard],
    }).compileComponents();

    fixture = TestBed.createComponent(Fcard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
