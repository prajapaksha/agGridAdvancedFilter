import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';

import { FilterBuilderComponent } from './filter-builder.component';

describe('FilterBuilderComponent', () => {
  let component: FilterBuilderComponent;
  let fixture: ComponentFixture<FilterBuilderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FilterBuilderComponent, HttpClientTestingModule]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FilterBuilderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
