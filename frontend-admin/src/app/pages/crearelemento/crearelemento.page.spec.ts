import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CrearelementoPage } from './crearelemento.page';

describe('CrearelementoPage', () => {
  let component: CrearelementoPage;
  let fixture: ComponentFixture<CrearelementoPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(CrearelementoPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
