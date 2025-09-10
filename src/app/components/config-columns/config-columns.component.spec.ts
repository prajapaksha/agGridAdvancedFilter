import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';

import { ConfigColumnsComponent } from './config-columns.component';

describe('ConfigColumnsComponent', () => {
  let component: ConfigColumnsComponent;
  let fixture: ComponentFixture<ConfigColumnsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConfigColumnsComponent, HttpClientTestingModule]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ConfigColumnsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
