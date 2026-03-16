import { ComponentFixture, TestBed } from '@angular/core/testing';

import { We } from './we';

describe('We', () => {
  let component: We;
  let fixture: ComponentFixture<We>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [We]
    })
    .compileComponents();

    fixture = TestBed.createComponent(We);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
