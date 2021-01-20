import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { ChekerPage } from './cheker.page';

describe('ChekerPage', () => {
  let component: ChekerPage;
  let fixture: ComponentFixture<ChekerPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ChekerPage ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(ChekerPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
