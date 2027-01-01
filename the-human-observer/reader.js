const root = document.documentElement;
const lang = root.lang;
const chapter = Number(document.body.dataset.chapter);
const base = '/the-human-observer/';
const store = {
  get(key) { try { return localStorage.getItem(base + key); } catch { return null; } },
  set(key, value) { try { localStorage.setItem(base + key, value); } catch {} }
};
root.dataset.dark = store.get('dark') ?? String(matchMedia('(prefers-color-scheme: dark)').matches);
function syncCover() {
  const cover = document.querySelector('.print img');
  if (cover) cover.src = base + (root.dataset.dark === 'true' ? 'night.webp' : 'home.webp');
}
syncCover();
document.querySelector('#theme').onclick = () => {
  root.dataset.dark = String(root.dataset.dark !== 'true');
  store.set('dark', root.dataset.dark);
  syncCover();
};
if (chapter) {
  const bar = document.querySelector('#progress');
  const scenes = [...document.querySelectorAll('.star')];
  const other = document.querySelector('#language');
  const update = () => {
    const ratio = scrollY / Math.max(1, root.scrollHeight - innerHeight);
    bar.style.width = `${Math.min(100, ratio * 100)}%`;
    const scene = scenes.filter(s => s.getBoundingClientRect().top < innerHeight * .45).pop();
    other.hash = scene?.id || '';
    store.set('bookmark', chapter + '/' + (scene ? '#' + scene.id : ''));
  };
  window.addEventListener('scroll', update, {passive:true});
  window.addEventListener('pageshow', update);
} else {
  const resume = document.querySelector('#resume');
  window.addEventListener('pageshow', () => {
    const saved = store.get('bookmark');
    if (!/^[1-6]\/(#scene-\d+)?$/.test(saved)) return;
    resume.href = base + lang + '/' + saved;
    resume.textContent = lang === 'zh' ? `续读第 ${saved[0]} 章 →` : `Continue chapter ${saved[0]} →`;
    resume.hidden = false;
  });
}
