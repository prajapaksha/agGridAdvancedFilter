import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SetStateComponent } from './set-state.component';

describe('SetStateComponent', () => {
  let component: SetStateComponent;
  let fixture: ComponentFixture<SetStateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SetStateComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SetStateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
