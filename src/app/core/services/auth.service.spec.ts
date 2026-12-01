import { TestBed } from '@angular/core/testing';
import { mockLearners } from '../../data/mock-data';
import { AuthService, LEARNER_DEMO_PASSWORD } from './auth.service';

describe('AuthService learner matricule login', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
  });

  afterEach(() => localStorage.clear());

  it('authenticates an existing learner, persists the session, and logs out', () => {
    const auth = TestBed.inject(AuthService);
    const learner = mockLearners[0];
    const result = auth.loginLearnerByMatricule(` ${learner.matricule.toLowerCase()} `, LEARNER_DEMO_PASSWORD);

    expect(result).toEqual({ ok: true, learnerId: learner.id });
    expect(auth.role()).toBe('learner');
    expect(auth.learnerId()).toBe(learner.id);
    expect(localStorage.getItem('fp-role')).toBe('learner');
    expect(localStorage.getItem('fp-user')).toBe(learner.id);

    auth.logout();

    expect(auth.role()).toBe('public');
    expect(localStorage.getItem('fp-role')).toBeNull();
    expect(localStorage.getItem('fp-user')).toBeNull();
  });

  it('distinguishes an unknown matricule from an incorrect demo password', () => {
    const auth = TestBed.inject(AuthService);

    expect(auth.loginLearnerByMatricule('IFEF-2099-999', LEARNER_DEMO_PASSWORD)).toEqual({
      ok: false,
      reason: 'not-found',
    });
    expect(auth.loginLearnerByMatricule(mockLearners[0].matricule, 'incorrect')).toEqual({
      ok: false,
      reason: 'wrong-password',
    });
    expect(auth.role()).toBe('public');
    expect(auth.login(mockLearners[0].email, LEARNER_DEMO_PASSWORD)).toBeNull();
  });
});
