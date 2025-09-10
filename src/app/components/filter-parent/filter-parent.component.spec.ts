import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';

import { FilterParentComponent } from './filter-parent.component';

describe('FilterParentComponent', () => {
  let component: FilterParentComponent;
  let fixture: ComponentFixture<FilterParentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FilterParentComponent, HttpClientTestingModule]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FilterParentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
