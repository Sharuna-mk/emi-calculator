import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Emicalculator } from './emicalculator';

describe('Emicalculator', () => {
  let component: Emicalculator;
  let fixture: ComponentFixture<Emicalculator>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Emicalculator]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Emicalculator);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
