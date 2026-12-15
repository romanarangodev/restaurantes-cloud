import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CrearmenucomidasPage } from './crearmenucomidas.page';

describe('CrearmenucomidasPage', () => {
  let component: CrearmenucomidasPage;
  let fixture: ComponentFixture<CrearmenucomidasPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(CrearmenucomidasPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
