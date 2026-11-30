import test from 'node:test';
import assert from 'node:assert/strict';
import { productionSearch } from '../search/load-production.mjs';

const { catalog, getGuideListing } = productionSearch();
const first = (query, filters = {}) => getGuideListing(catalog, { q: query, ...filters }).entries[0]?.href;
const noFly = '/blog/no-fly-turkey-itinerary';

test('explicit avoidance of domestic flights leads to the ground transport itinerary', () => {
  for (const query of ['Travel around Turkey without domestic flights', 'A no-fly Turkey itinerary', 'Plan a Turkey trip avoiding flights']) {
    assert.equal(first(query), noFly, query);
  }
});

test('no-flight preference neither overrides topic filters nor claims routes in another country', () => {
  assert.notEqual(first('Travel around Greece without domestic flights'), noFly);
  assert.notEqual(first('Travel around Turkey without domestic flights', { topic: 'health' }), noFly);
  assert.notEqual(first('Domestic flights in Turkey'), noFly);
});

test('separate medical travel insurance question returns the actual coverage guide', () => {
  assert.equal(first('Do I need separate medical travel insurance?'), '/blog/medical-travel-insurance-turkey');
  assert.notEqual(first('Do I need separate car insurance?'), '/blog/medical-travel-insurance-turkey');
});
