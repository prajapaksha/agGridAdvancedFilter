import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';

import { GridStateComponent } from './grid-state.component';

describe('GridStateComponent', () => {
  let component: GridStateComponent;
  let fixture: ComponentFixture<GridStateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GridStateComponent, HttpClientTestingModule]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GridStateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
