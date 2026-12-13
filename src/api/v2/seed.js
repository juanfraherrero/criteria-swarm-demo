// The fixture set needs PANTRY_SEED=fixtures (make setup writes .env.test).
export function seed() {
  if (process.env.PANTRY_SEED !== 'fixtures') return [];
  return [
    { id: 'it_1', name: 'Rice', category: 'grains', quantity: 4, archived: false },
    { id: 'it_2', name: 'Lentils', category: 'legumes', quantity: 1, archived: false },
    { id: 'it_3', name: 'Oats', category: 'grains', quantity: 0, archived: false },
    { id: 'it_4', name: 'Chickpeas', category: 'legumes', quantity: 6, archived: false },
    { id: 'it_5', name: 'Old flour', category: 'grains', quantity: 2, archived: true },
  ];
}
