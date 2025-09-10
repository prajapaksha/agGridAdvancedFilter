import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';

import { ConfigFilterBuilderComponent } from './config-filter-builder.component';

describe('ConfigFilterBuilderComponent', () => {
  let component: ConfigFilterBuilderComponent;
  let fixture: ComponentFixture<ConfigFilterBuilderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConfigFilterBuilderComponent, HttpClientTestingModule]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ConfigFilterBuilderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
