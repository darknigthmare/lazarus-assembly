import assert from 'node:assert/strict';
import { existsSync, readFileSync, statSync } from 'node:fs';
import test from 'node:test';
import { ENDINGS, MISSION_TEMPLATES, RANDOM_EVENTS } from '../src/data.js';
import { ART, ART_FILE_PATHS, BASE_ART_FILE_PATHS, ART_IDS } from '../src/art.js';
import { artFor } from '../src/art.js';

function jpegSize(buffer) {
  assert.equal(buffer[0], 0xff);
  assert.equal(buffer[1], 0xd8);
  let offset = 2;
  const startOfFrameMarkers = new Set([0xc0, 0xc1, 0xc2, 0xc3, 0xc5, 0xc6, 0xc7, 0xc9, 0xca, 0xcb, 0xcd, 0xce, 0xcf]);

  while (offset < buffer.length) {
    while (offset < buffer.length && buffer[offset] !== 0xff) offset += 1;
    while (offset < buffer.length && buffer[offset] === 0xff) offset += 1;
    const marker = buffer[offset];
    offset += 1;
    if (marker === 0xd8 || marker === 0xd9 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) continue;
    const length = buffer.readUInt16BE(offset);
    if (startOfFrameMarkers.has(marker)) {
      return { width: buffer.readUInt16BE(offset + 5), height: buffer.readUInt16BE(offset + 3) };
    }
    offset += length;
  }

  throw new Error('Dimension JPEG introuvable.');
}

function imageSize(file) {
  const buffer = readFileSync(file);
  const pngSignature = '89504e470d0a1a0a';
  if (buffer.subarray(0, 8).toString('hex') === pngSignature) {
    return { width: buffer.readUInt32BE(16), height: buffer.readUInt32BE(20) };
  }
  return jpegSize(buffer);
}

test('le registre couvre chaque mission, événement et conclusion', () => {
  assert.deepEqual(ART_IDS.missions, MISSION_TEMPLATES.map(({ id }) => id));
  assert.deepEqual(ART_IDS.events, RANDOM_EVENTS.filter((e) => !e.act).map(({ id }) => id));
  assert.deepEqual(ART_IDS.endings, Object.keys(ENDINGS).filter((id) => !ENDINGS[id].act));
  for (const e of RANDOM_EVENTS.filter((ev) => ev.act)) assert.ok(artFor('events', e.id), 'alias ' + e.id);
  for (const id of Object.keys(ENDINGS).filter((k) => ENDINGS[k].act)) assert.ok(artFor('endings', id), 'alias ' + id);
  assert.equal(Object.keys(ART.missions).length, 12);
  assert.ok(ART_IDS.events.every(id => ART.events[id]));
  assert.ok(ART_IDS.endings.every(id => ART.endings[id]));
});

test('les visuels du jeu sont présents et uniques', () => {
  assert.equal(BASE_ART_FILE_PATHS.length, 73);
  assert.equal(new Set(ART_FILE_PATHS).size, ART_FILE_PATHS.length);
  for (const file of ART_FILE_PATHS) {
    assert.ok(existsSync(file), `Ressource absente : ${file}`);
    const minimum = BASE_ART_FILE_PATHS.includes(file) ? 5_000 : 0;
    assert.ok(statSync(file).size > minimum, `Ressource vide ou invalide : ${file}`);
  }
});

test('les formats livrés respectent leurs dimensions contractuelles', () => {
  const contracts = [
    ['assets/art/v1/core/title-subject.jpg', 1600, 900],
    ['assets/art/v1/core/setup-capsule.jpg', 1000, 1250],
    ['assets/art/v1/core/assembly-stage.jpg', 1600, 900],
    ['assets/art/v1/core/surgery-stage.jpg', 1600, 900],
    ['assets/art/v1/core/lab-habitat.jpg', 1440, 960],
    ['assets/art/v1/social/og-cover.jpg', 1200, 630],
    ['assets/art/v1/icons/icon-192.png', 192, 192],
    ['assets/art/v1/icons/icon-512.png', 512, 512],
    ['assets/art/v1/icons/icon-maskable-512.png', 512, 512],
    ['assets/art/v1/icons/apple-touch-icon.png', 180, 180],
    ['assets/art/v1/screenshots/desktop-title.png', 1280, 720],
    ['assets/art/v1/screenshots/mobile-title.png', 390, 844]
    ,['assets/art/v3/core/assembly-stage.jpg', 1600, 900]
    ,['assets/art/v3/core/surgery-stage.jpg', 1600, 900]
    ,['assets/art/v3/core/habitat-standing.jpg', 1600, 900]
    ,['assets/art/v3/core/habitat-resting.jpg', 1600, 900]
    ,['assets/art/v3/subject/portrait.jpg', 512, 512]
    ,['assets/art/v3/branding/nex-mark.jpg', 512, 512]
    ,['assets/art/v3/tutorial/time.jpg', 1200, 400]
    ,['assets/art/v3/tutorial/relationship.jpg', 1200, 400]
    ,['assets/art/v3/tutorial/outside.jpg', 1200, 400]
    ,['assets/art/v3/tutorial/day14.jpg', 1200, 400]
    ,['assets/art/v3/textures/nex-grain.jpg', 512, 512]
    ,['assets/art/v4/surfaces/screen-atmosphere.jpg', 1600, 900]
    ,['assets/art/v4/surfaces/panel-surface.jpg', 512, 512]
    ,['assets/art/v4/surfaces/panel-active.jpg', 512, 512]
    ,['assets/art/v4/overlays/vignette.jpg', 1600, 900]
    ,['assets/art/v4/overlays/side-shade.jpg', 1600, 900]
    ,['assets/art/v4/overlays/bottom-shade.jpg', 1200, 800]
    ,['assets/art/v4/effects/awakening-flare.jpg', 1200, 675]
    ,['assets/art/v4/ui/calibration-scan.jpg', 1200, 240]
    ,['assets/art/v4/ui/biosignal.jpg', 1200, 240]
  ];
  for (const id of ['habitat', 'clinic', 'training', 'city', 'workshop', 'records']) contracts.push([`assets/art/v3/icons/tabs/${id}.jpg`, 256, 256]);
  for (const id of ['story', 'standard', 'survival']) contracts.push([`assets/art/v3/icons/difficulty/${id}.jpg`, 256, 256]);
  for (const id of ART_IDS.missions) contracts.push([`assets/art/v1/missions/${id}.jpg`, 1200, 800]);
  for (const id of ART_IDS.events) contracts.push([`assets/art/v1/events/${id}.jpg`, 1200, 675]);
  for (const id of ART_IDS.endings) contracts.push([`assets/art/v1/endings/${id}.jpg`, 1600, 900]);

  for (const [file, width, height] of contracts) {
    assert.deepEqual(imageSize(file), { width, height }, file);
  }
});

test('le budget complet des illustrations reste inférieur à 8 Mio', () => {
  const bytes = BASE_ART_FILE_PATHS.reduce((sum, file) => sum + statSync(file).size, 0);
  assert.ok(bytes < 8 * 1024 * 1024, `Budget visuel dépassé : ${bytes} octets`);
});

test('les surfaces illustrées n’utilisent plus de dégradés CSS procéduraux', () => {
  const styles = readFileSync('src/styles.css', 'utf8');
  assert.doesNotMatch(styles, /(?:linear|radial|conic)-gradient\(/);
});

test('le shell public annonce le visuel de titre, Open Graph et les icônes PWA', () => {
  const html = readFileSync('index.html', 'utf8');
  const manifest = JSON.parse(readFileSync('manifest.webmanifest', 'utf8'));
  const vercel = JSON.parse(readFileSync('vercel.json', 'utf8'));
  assert.match(html, /rel="preload"[^>]+title-subject\.jpg/);
  assert.match(html, /og-cover\.jpg/);
  assert.match(html, /apple-touch-icon\.png/);
  assert.ok(manifest.icons.some(({ purpose, sizes }) => purpose === 'maskable' && sizes === '512x512'));
  assert.ok(manifest.screenshots.some(({ form_factor, sizes }) => form_factor === 'wide' && sizes === '1280x720'));
  assert.ok(manifest.screenshots.some(({ form_factor, sizes }) => form_factor === 'narrow' && sizes === '390x844'));
  const artHeaders = vercel.headers.find(({ source }) => source === '/assets/art/v1/(.*)')?.headers || [];
  assert.ok(artHeaders.some(({ key, value }) => key.toLowerCase() === 'cache-control' && /max-age=31536000/.test(value) && /immutable/.test(value)));
  const artV2Headers = vercel.headers.find(({ source }) => source === '/assets/art/v2/(.*)')?.headers || [];
  assert.ok(artV2Headers.some(({ key, value }) => key.toLowerCase() === 'cache-control' && /max-age=31536000/.test(value) && /immutable/.test(value)));
  const artV3Headers = vercel.headers.find(({ source }) => source === '/assets/art/v3/(.*)')?.headers || [];
  assert.ok(artV3Headers.some(({ key, value }) => key.toLowerCase() === 'cache-control' && /max-age=31536000/.test(value) && /immutable/.test(value)));
  const artV4Headers = vercel.headers.find(({ source }) => source === '/assets/art/v4/(.*)')?.headers || [];
  assert.ok(artV4Headers.some(({ key, value }) => key.toLowerCase() === 'cache-control' && /max-age=31536000/.test(value) && /immutable/.test(value)));
});

test('les six plans de l’introduction ont une image par édition', async () => {
  const { CINEMATICS } = await import('../src/cinematics.js');
  const images = new Set();
  for (const { art: [group, id] } of CINEMATICS.intro.shots) {
    assert.equal(group, 'intro');
    for (const [edition, explicit] of [['v6', false], ['x1', true]]) {
      const file = `assets/art/${edition}/intro/${id}.jpg`;
      assert.ok(artFor(group, id, '', explicit).endsWith('/' + file));
      assert.ok(ART_FILE_PATHS.includes(file));
      assert.deepEqual(imageSize(file), { width: 1600, height: 900 });
      assert.ok(statSync(file).size <= 220 * 1024);
      images.add(file);
    }
  }
  assert.equal(images.size, 12);
});
