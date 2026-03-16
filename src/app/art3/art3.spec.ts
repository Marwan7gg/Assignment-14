import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Art3 } from './art3';

describe('Art3', () => {
  let component: Art3;
  let fixture: ComponentFixture<Art3>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Art3]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Art3);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
