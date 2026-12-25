const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { io: connect } = require('socket.io-client');
const { server, io } = require('../index');

let base;
let client;

const once = (socket, event) =>
  new Promise((resolve) => socket.once(event, resolve));

before(async () => {
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  base = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
  if (client) client.disconnect();
  io.close();
  await new Promise((resolve) => server.close(resolve));
});

test('healthz responds', async () => {
  const res = await fetch(`${base}/healthz`);
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { ok: true });
});

test('socket handshake sends the current (empty) list', async () => {
  client = connect(base, { transports: ['websocket'] });
  const movies = await once(client, 'get_movies');
  assert.deepEqual(movies, []);
});

test('add_movie broadcasts a whitelisted movie', async () => {
  const added = once(client, 'movie_added');
  client.emit('add_movie', {
    id: 'tt-test-1',
    title: 'Test Film',
    year: '2026',
    evil: 'must not be broadcast',
    watched: true, // server forces watched=false on add
  });
  const movie = await added;
  assert.equal(movie.title, 'Test Film');
  assert.equal(movie.watched, false);
  assert.equal(movie.evil, undefined);
  assert.ok(movie.addedAt);
});

test('duplicate and invalid adds are ignored', async () => {
  let broadcasts = 0;
  const counter = () => { broadcasts += 1; };
  client.on('movie_added', counter);
  client.emit('add_movie', { id: 'tt-test-1', title: 'Duplicate' });
  client.emit('add_movie', { id: 'tt-test-2' }); // no title
  client.emit('add_movie', 'not an object');
  await new Promise((resolve) => setTimeout(resolve, 300));
  client.off('movie_added', counter);
  assert.equal(broadcasts, 0);
});

test('toggle_watched flips and broadcasts', async () => {
  const updated = once(client, 'movie_updated');
  client.emit('toggle_watched', 'tt-test-1');
  const movie = await updated;
  assert.equal(movie.watched, true);
});

test('search_movie returns local rich-data matches', { timeout: 15000 }, async () => {
  const results = once(client, 'search_results');
  client.emit('search_movie', 'Inception');
  const movies = await results;
  assert.ok(movies.some((m) => m.title === 'Inception'));
});

test('remove_movie broadcasts removal', async () => {
  const removed = once(client, 'movie_removed');
  client.emit('remove_movie', 'tt-test-1');
  assert.equal(await removed, 'tt-test-1');
});
