import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { CcGenPage } from './cc-gen.page';

describe('CcGenPage', () => {
  let component: CcGenPage;
  let fixture: ComponentFixture<CcGenPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CcGenPage ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(CcGenPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
