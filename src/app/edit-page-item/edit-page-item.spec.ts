import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditPageItem } from './edit-page-item';

describe('EditPageItem', () => {
  let component: EditPageItem;
  let fixture: ComponentFixture<EditPageItem>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditPageItem],
    }).compileComponents();

    fixture = TestBed.createComponent(EditPageItem);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
