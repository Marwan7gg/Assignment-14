import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Blogs2 } from './blogs2';

describe('Blogs2', () => {
  let component: Blogs2;
  let fixture: ComponentFixture<Blogs2>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Blogs2]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Blogs2);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
