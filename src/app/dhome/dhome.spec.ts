import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Dhome } from './dhome';

describe('Dhome', () => {
  let component: Dhome;
  let fixture: ComponentFixture<Dhome>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Dhome],
    }).compileComponents();

    fixture = TestBed.createComponent(Dhome);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
