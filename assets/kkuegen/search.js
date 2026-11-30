// search.json(제목·URL·날짜·카테고리·태그·요약)을 받아 부분 문자열로 찾는다. 라이브러리 없음.
(() => {
  const input = document.getElementById("search");
  const box = document.getElementById("search-results");
  if (!input || !box) return;
  let index = null;

  const load = () => {
    index ??= fetch(input.dataset.index).then((r) => r.json()).catch(() => []);
    return index;
  };
  const haystack = (p) =>
    [p.title, p.excerpt, ...p.categories, ...p.tags].join("\n").toLowerCase();
  const item = (p) => {
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.href = p.url;
    a.textContent = p.title;
    const time = document.createElement("small");
    time.textContent = ` ${p.date.slice(0, 10)}`;
    li.append(a, time);
    return li;
  };

  input.addEventListener("focus", load, { once: true });
  input.addEventListener("input", async () => {
    const q = input.value.trim().toLowerCase();
    if (!q) {
      box.hidden = true;
      return;
    }
    const hits = (await load()).filter((p) => haystack(p).includes(q));
    const list = document.createElement("ul");
    list.append(...hits.slice(0, 30).map(item));
    const head = document.createElement("p");
    head.textContent = `"${input.value.trim()}" ${hits.length}건`;
    box.replaceChildren(head, list);
    box.hidden = false;
  });
})();
