import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProcuctAlertComponent } from './procuct-alert.component';

describe('ProcuctAlertComponent', () => {
  let component: ProcuctAlertComponent;
  let fixture: ComponentFixture<ProcuctAlertComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ProcuctAlertComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProcuctAlertComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
