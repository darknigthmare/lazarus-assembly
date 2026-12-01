import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { ENDINGS } from '../src/data.js';
import { ART } from '../src/art.js';
import { DIALOGUE_TOPICS, DIALOGUE_STAGES, dialogueStage } from '../src/dialogue.js';
import { CINEMATICS, ENDING_EPILOGUES, endingCinematic } from '../src/cinematics.js';
import * as L from '../src/logic.js';

function awakened(seed = 'narrative') {
  const state = L.createGameState({ seed, settings: { tutorial: false } });
  L.autoSelectBalanced(state);
  L.commitAssembly(state);
  for (let i = 0; i < 40 && !state.surgery.complete; i += 1) L.recordSurgeryPass(state, 90, false);
  L.finalizeSurgery(state, 'Lazarus');
  state.pendingEvent = null;
  return state;
}

test('chaque nœud de dialogue a ses trois stades, ses réponses et des liens valides', () => {
  for (const topic of DIALOGUE_TOPICS) {
    assert.ok(topic.nodes.start, topic.id);
    for (const [nodeId, node] of Object.entries(topic.nodes)) {
      for (const stage of DIALOGUE_STAGES) assert.ok(node.line[stage.id], topic.id + '/' + nodeId + '/' + stage.id);
      assert.ok(node.replies.length >= 2, topic.id + '/' + nodeId);
      for (const reply of node.replies) {
        assert.ok(reply.text);
        if (reply.next) assert.ok(topic.nodes[reply.next], topic.id + ' -> ' + reply.next);
        else assert.ok(reply.close, topic.id + '/' + reply.id + ' doit conclure');
      }
    }
  }
  assert.equal(dialogueStage(10).id, 'gestural');
  assert.equal(dialogueStage(30).id, 'fragments');
  assert.equal(dialogueStage(80).id, 'speech');
});

test('une conversation applique ses effets, avance le temps et respecte le délai', () => {
  const state = awakened();
  assert.equal(L.dialogueAvailability(state).available, true);
  const trust = state.creature.personality.trust;
  const hour = L.absoluteHour(state);
  assert.equal(L.beginDialogue(state, 'first_contact').ok, true);
  assert.equal(L.dialogueReply(state, 'first_contact', 'start', 'stay').nextNode, 'stay');
  const end = L.dialogueReply(state, 'first_contact', 'stay', 'promise');
  assert.equal(end.closed, true);
  assert.ok(state.creature.personality.trust > trust);
  assert.ok(L.absoluteHour(state) > hour);
  assert.equal(L.dialogueAvailability(state).available, false);
  assert.equal(L.beginDialogue(state, 'first_contact').ok, false);
  assert.equal(L.dialogueReply(state, 'name', 'start', 'yours').ok, false);
});

test('les sujets se débloquent selon les conditions et la sauvegarde conserve l’historique', () => {
  const state = awakened();
  state.creature.attributes.cognition = 5;
  assert.ok(!L.availableDialogueTopics(state).some((t) => t.id === 'name'));
  state.creature.attributes.cognition = 40;
  assert.ok(L.availableDialogueTopics(state).some((t) => t.id === 'name'));
  assert.ok(!L.availableDialogueTopics(state).some((t) => t.id === 'donors'));
  state.identity.revealed = ['brain'];
  assert.ok(L.availableDialogueTopics(state).some((t) => t.id === 'donors'));
  L.beginDialogue(state, 'name');
  const restored = L.deserializeState(L.serializeState(state));
  assert.deepEqual(restored.dialogue.seen, ['name']);
  const dirty = JSON.parse(L.serializeState(state)); dirty.dialogue = { seen: ['x', 'name'], lastHour: 'z' };
  assert.deepEqual(L.deserializeState(JSON.stringify(dirty)).dialogue, { seen: ['name'], lastHour: -100 });
});

test('le nom du sujet est injecté dans les répliques', () => {
  const state = awakened();
  state.creature.attributes.cognition = 60;
  const node = DIALOGUE_TOPICS.find((t) => t.id === 'name').nodes.start;
  assert.match(L.dialogueLine(state, node).text, /Lazarus/);
});

test('chaque plan de cinématique pointe vers une illustration existante', () => {
  const all = [...Object.values(CINEMATICS), ...Object.keys(ENDINGS).map((id) => endingCinematic(id, ENDINGS[id].title, ENDINGS[id].text))];
  for (const cinematic of all) {
    assert.ok(cinematic.shots.length >= 2, cinematic.id);
    for (const shot of cinematic.shots) {
      assert.ok(ART[shot.art[0]]?.[shot.art[1]], cinematic.id + ' : ' + shot.art.join('.'));
      assert.ok(shot.lines.length >= 1);
      if (shot.explicit) assert.ok(shot.explicit.length >= 1);
    }
  }
  for (const id of Object.keys(ENDINGS)) assert.ok(ENDING_EPILOGUES[id]?.length, id);
});

test('les réglages Cinématiques sont actifs par défaut et les modules publiés', async () => {
  assert.equal(L.createGameState({}).settings.cinematics, true);
  assert.equal(L.createGameState({ settings: { cinematics: false } }).settings.cinematics, false);
  const worker = await readFile(new URL('../service-worker.js', import.meta.url), 'utf8');
  const server = await readFile(new URL('../tools/dev-server.mjs', import.meta.url), 'utf8');
  for (const file of ['dialogue', 'cinematics']) { assert.ok(worker.includes('./src/' + file + '.js')); assert.ok(server.includes('/src/' + file + '.js')); }
});

test('la manette, le plein écran et la décroissance de suspicion sont publiés', async () => {
  const worker = await readFile(new URL('../service-worker.js', import.meta.url), 'utf8');
  assert.ok(worker.includes('./src/gamepad.js'));
  assert.equal(L.SUSPICION_DAILY_DECAY, 3);
  const g = await import('../src/gamepad.js');
  assert.equal(typeof g.initGamepad, 'function');
  assert.equal(typeof g.initGamepad(), 'function');
});
