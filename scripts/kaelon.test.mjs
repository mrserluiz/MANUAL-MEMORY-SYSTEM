import test from 'node:test';
import assert from 'node:assert/strict';
import { rawUrl, loadContext } from './kaelon.mjs';

const root = 'https://raw.githubusercontent.com/mrserluiz/MANUAL-MEMORY-SYSTEM/main/';
const manual = '- manual de continuidade';
const profile = '- identidade: Kaelon';
const wiki = '- oito entradas por página';
const index = [
  '| Projeto | Memória | Referência |',
  '| Site e Wiki do EtherCraft | [Wiki](EtherCraft_Site.md) | [Site](https://github.com/mrserluiz/EtherCraft) |',
  '| EtherRaceSystem | [Contexto](https://github.com/mrserluiz/EtherRaceSystem/blob/docs/memoria-projeto/docs/CONTEXTO.md) (branch de docs) | README |',
  '| Spam | [Não permitido](https://example.com/anything) | — |'
].join('\n');
function fixtures(extra = {}) {
  const calls = [];
  const data = {
    [root + 'memories/INDEX.md']: index, [root + 'SYSTEM.md']: manual,
    [root + 'memories/CHAT_PERFIL.md']: profile,
    [root + 'memories/EtherCraft_Site.md']: wiki,
    'https://raw.githubusercontent.com/mrserluiz/EtherRaceSystem/docs/memoria-projeto/docs/CONTEXTO.md': 'contexto remoto',
    ...extra
  };
  return { calls, fetcher: async (url, options) => {
    assert.equal(options.method, 'GET');
    assert.equal(options.credentials, 'omit');
    assert.equal(options.redirect, 'error');
    calls.push(url);
    return url in data ? new Response(data[url]) : new Response('', { status: 404 });
  } };
}
test('lista somente memorias permitidas e nao abre o perfil', async () => {
  const { calls, fetcher } = fixtures();
  const result = await loadContext({ list: true, fetcher });
  assert.equal(result.projects.length, 2);
  assert.equal(calls.length, 1);
});
test('retoma Wiki com manual, perfil e uma memoria', async () => {
  const { calls, fetcher } = fixtures();
  const result = await loadContext({ project: 'Wiki EtherCraft', fetcher });
  assert.equal(result.project, 'Site e Wiki do EtherCraft');
  assert.deepEqual(result.sources.map(x => x.content), [manual, profile, wiki]);
  assert.equal(calls.length, 4);
});
test('aceita fonte em branch de documentacao', async () => {
  const { fetcher } = fixtures();
  const result = await loadContext({ project: 'EtherRaceSystem', fetcher });
  assert.equal(result.sources[2].content, 'contexto remoto');
});
test('sem projeto, carrega apenas manual e perfil', async () => {
  const { fetcher } = fixtures();
  const result = await loadContext({ fetcher });
  assert.equal(result.project, null);
  assert.equal(result.sources.length, 2);
});
test('bloqueia outras origens e falha sem inventar projeto ou fonte', async () => {
  for (const url of ['https://example.com/mrserluiz/project/blob/main/test.md',
    'https://github.com/outro/project/blob/main/test.md',
    'https://github.com/mrserluiz/project/blob/main/test%2Fprivate.md']) {
    assert.throws(() => rawUrl(url), /permitidos/);
  }
  await assert.rejects(loadContext({ project: 'Não existe', fetcher: fixtures().fetcher }), /não encontrado/);
  await assert.rejects(loadContext({ fetcher: async () => new Response('', { status: 404 }) }), /HTTP 404/);
});
test('marca trechos omitidos e recusa entradas acima do limite', async () => {
  const location = root + 'memories/EtherCraft_Site.md';
  const long = await loadContext({ project: 'Wiki', fetcher: fixtures({ [location]: 'a'.repeat(25000) }).fetcher });
  assert.equal(long.sources[2].truncated, true);
  assert.match(long.sources[2].content, /trecho omitido/);
  await assert.rejects(loadContext({ project: 'Wiki', fetcher: fixtures({ [location]: 'a'.repeat(300001) }).fetcher }), /grande demais/);
});
