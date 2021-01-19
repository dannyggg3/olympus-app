import { TestBed } from '@angular/core/testing';

import { WsOlympusService } from './ws-olympus.service';

describe('WsOlympusService', () => {
  let service: WsOlympusService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(WsOlympusService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
