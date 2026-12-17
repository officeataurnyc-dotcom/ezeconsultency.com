{
  const SRC = `<page>
  <header id="top">
    <a class="logo" href="/">EZE Academy</a>
    <a class="menu" href="/courses">Courses</a>
    <a class="menu" href="/login">Log in</a>
  </header>
  <form id="search">
    <input type="text" name="q"/>
    <button type="submit">Search</button>
  </form>
  <ul id="courses">
    <li class="open">QA Automation</li>
    <li class="full">Java Full Stack</li>
    <li class="open">Cyber Security</li>
    <li class="open">Data Analyst</li>
  </ul>
  <table id="fees">
    <tr><td>Academic Pro</td><td>500</td></tr>
    <tr><td>Crash Course</td><td>1000</td></tr>
  </table>
</page>`;
  const T = [['Select every list item (li)', '//li', 'Two slashes search the whole page.'], ['Select the search text box by its name', "//input[@name='q']", 'Use square brackets and @ for an attribute.'], ['Select the Search button by its text', "//button[text()='Search']", 'text() compares the visible text.'], ['Select all courses with the class "open"', "//li[@class='open']", 'Match the class attribute.'], ['Select the last course in the list', "//ul[@id='courses']/li[last()]", 'last() gives the final position.'], ['Select the link whose address contains "login"', "//a[contains(@href,'login')]", 'contains(a, b) looks for part of a value.'], ['Select the price cell next to "Crash Course"', "//td[text()='Crash Course']/following-sibling::td", 'following-sibling moves to the next cells in the row.'], ['Select the list that contains "Cyber Security"', "//li[text()='Cyber Security']/parent::ul", 'parent:: goes one level up.']];
  const doc = new DOMParser().parseFromString(SRC, 'application/xml'), id = i => document.getElementById(i), src = id('xp-src'), out = id('xp-out'), inp = id('xp-in'); let n = 0; const done = new Set();
  const run = x => { const r = doc.evaluate(x, doc, null, XPathResult.ORDERED_NODE_SNAPSHOT_TYPE, null); return Array.from({ length: r.snapshotLength }, (_, i) => r.snapshotItem(i)); };
  const paint = hits => { src.textContent = ''; const walk = (e, d) => { const pad = '  '.repeat(d), s = document.createElement('span'); if (hits.includes(e)) s.className = 'hit'; const at = [...e.attributes].map(a => ` ${a.name}="${a.value}"`).join(''), kids = [...e.children]; src.append(pad); src.append(s); if (!kids.length) { s.textContent = e.textContent ? `<${e.tagName}${at}>${e.textContent}</${e.tagName}>` : `<${e.tagName}${at}/>`; src.append('\n'); } else { s.textContent = `<${e.tagName}${at}>`; src.append('\n'); kids.forEach(k => walk(k, d + 1)); src.append(`${pad}</${e.tagName}>\n`); } }; walk(doc.documentElement, 0); };
  const show = () => { id('xp-step').textContent = `Task ${n + 1} of ${T.length}`; id('xp-task').textContent = T[n][0]; id('xp-score').textContent = `Solved: ${done.size}`; inp.value = ''; out.textContent = ''; out.className = ''; id('xp-next').textContent = 'Skip'; paint([]); };
  id('xp-form').addEventListener('submit', e => { e.preventDefault(); let h; try { h = run(inp.value.trim()); } catch { paint([]); out.className = 'bad'; out.textContent = 'This is not a valid XPath for elements. Check brackets and quotes.'; return; } paint(h); const w = run(T[n][1]), ok = h.length === w.length && h.every(x => w.includes(x)); if (ok) { done.add(n); id('xp-next').textContent = 'Next task'; id('xp-score').textContent = `Solved: ${done.size}`; } out.className = ok ? 'ok' : 'bad'; out.textContent = ok ? `Correct. One way to write it: ${T[n][1]}` : `Your expression matched ${h.length}. This task needs ${w.length === 1 ? 'one specific element' : w.length + ' elements'}.`; });
  id('xp-hint').addEventListener('click', () => { out.className = ''; out.textContent = T[n][2]; });
  id('xp-next').addEventListener('click', () => { n = (n + 1) % T.length; show(); inp.focus(); });
  show();
}
