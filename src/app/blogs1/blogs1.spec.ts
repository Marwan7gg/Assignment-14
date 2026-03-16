import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Blogs1 } from './blogs1';

describe('Blogs1', () => {
  let component: Blogs1;
  let fixture: ComponentFixture<Blogs1>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Blogs1]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Blogs1);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
