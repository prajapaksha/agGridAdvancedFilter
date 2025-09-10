import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';

import { ConfigFilterComponent } from './config-filter.component';

describe('ConfigFilterComponent', () => {
  let component: ConfigFilterComponent;
  let fixture: ComponentFixture<ConfigFilterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConfigFilterComponent, HttpClientTestingModule]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ConfigFilterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
