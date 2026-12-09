import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ParticipantCase } from './participant-case';

describe('ParticipantCase', () => {
  let component: ParticipantCase;
  let fixture: ComponentFixture<ParticipantCase>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ParticipantCase],
    }).compileComponents();

    fixture = TestBed.createComponent(ParticipantCase);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
