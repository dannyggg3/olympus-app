import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { MisccsPage } from './misccs.page';

describe('MisccsPage', () => {
  let component: MisccsPage;
  let fixture: ComponentFixture<MisccsPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MisccsPage ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(MisccsPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
