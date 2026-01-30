import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Emiheader } from './emiheader';

describe('Emiheader', () => {
  let component: Emiheader;
  let fixture: ComponentFixture<Emiheader>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Emiheader]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Emiheader);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
