const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const replies = [];
const calls = [];
const self = { postMessage: (message) => replies.push(message) };
const ctx = vm.createContext({ self, URLSearchParams, performance, importScripts() {} });
const source = fs.readFileSync(__dirname + '/server_worker.js', 'utf8');
vm.runInContext(source + `
    Module = {
        ccall: () => 9000,
        _SoloServer_GetMonsterCount: () => 0,
        _SoloServer_GetPlayerCount: () => 1,
        _SoloServer_DisconnectPlayer() {},
        _SoloServer_LearnClassSkills(index) {
            calls.push(index);
            return calls.length === 1 ? 3 : 0;
        }
    };
`, Object.assign(ctx, { calls }));

async function send(action, payload) {
    await self.onmessage({ data: { action, payload } });
    return replies.at(-1);
}

(async () => {
    assert.equal((await send('LEARN_CLASS_SKILLS', { id: 1 })).learned, -1);
    assert.equal(calls.length, 0);
    await send('CONNECT_PLAYER', {});
    const learned = await send('LEARN_CLASS_SKILLS', { id: 2, index: 9001 });
    assert.equal(learned.type, 'CLASS_SKILLS_RESULT');
    assert.equal(learned.id, 2);
    assert.equal(learned.learned, 3);
    assert.deepEqual(calls, [9000], 'worker uses its connected player, never a supplied index');
    assert.equal((await send('LEARN_CLASS_SKILLS', { id: 3 })).learned, 0);
    await send('DISCONNECT_PLAYER', { index: 9000 });
    assert.equal((await send('LEARN_CLASS_SKILLS', { id: 4 })).learned, -1);
    assert.deepEqual(calls, [9000, 9000]);
    console.log('PASS: solo skill grants route only to the active connection');
})().catch((err) => {
    console.error(err);
    process.exitCode = 1;
});
