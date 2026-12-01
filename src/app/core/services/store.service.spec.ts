import { TestBed } from '@angular/core/testing';
import { mockLearners } from '../../data/mock-data';
import { StoreService } from './store.service';

describe('StoreService professional profiles', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
  });

  afterEach(() => localStorage.clear());

  it('updates the shared profile completion when availability is saved', () => {
    const store = TestBed.inject(StoreService);
    const learner = store.learners()[0];

    expect(store.profileCompletion(learner.id)).toBe(86);

    store.updateLearner({ ...learner, availability: 'Disponible immédiatement' });

    expect(store.profileCompletion(learner.id)).toBe(100);
  });

  it('migrates saved string skills to leveled skills without resetting the profile', () => {
    const savedLearners = mockLearners.map((learner, index) =>
      index === 0 ? { ...learner, city: 'Bouaké', skills: ['Retouches'] } : learner,
    );
    localStorage.setItem('fp-learners', JSON.stringify(savedLearners));

    const store = TestBed.inject(StoreService);

    expect(store.learners()[0].city).toBe('Bouaké');
    expect(store.learners()[0].skills).toEqual([{ name: 'Retouches', level: 'Intermédiaire' }]);
    expect(JSON.parse(localStorage.getItem('fp-learners') ?? '[]')[0].skills).toEqual([
      { name: 'Retouches', level: 'Intermédiaire' },
    ]);
  });
});
