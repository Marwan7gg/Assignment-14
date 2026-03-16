import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Article2 } from './article2';

describe('Article2', () => {
  let component: Article2;
  let fixture: ComponentFixture<Article2>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Article2]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Article2);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
