{
  const id = i => document.getElementById(i), say = (i, m, c = 'ok') => { id(i).className = c; id(i).textContent = m; };
  id('practice-form').addEventListener('submit', e => { e.preventDefault(); const d = new FormData(e.target), miss = ['name', 'email', 'date', 'course', 'mode', 'terms'].filter(k => !d.get(k)); if (miss.length) return say('p-result', 'Please complete: ' + miss.join(', '), 'bad'); if (!id('p-email').checkValidity()) return say('p-result', 'Please enter a valid email', 'bad'); say('p-result', 'Form submitted successfully'); });
  id('load-result').addEventListener('click', e => { const b = e.currentTarget; b.disabled = true; say('delayed', 'Loading', ''); setTimeout(() => { say('delayed', 'Result loaded'); b.disabled = false; }, 3000); });
  id('enable-btn').addEventListener('click', () => setTimeout(() => { id('locked-btn').disabled = false; id('locked-btn').textContent = 'Unlocked button'; }, 1500));
  const dl = id('p-dialog'); id('open-dialog').addEventListener('click', () => dl.showModal());
  id('dlg-ok').addEventListener('click', () => { dl.close(); say('dlg-result', 'You chose Confirm'); }); id('dlg-cancel').addEventListener('click', () => { dl.close(); say('dlg-result', 'You chose Cancel', 'bad'); });
  const z = id('drop-zone'); id('drag-item').addEventListener('dragstart', e => e.dataTransfer.setData('text/plain', 'drag-item')); z.addEventListener('dragover', e => e.preventDefault()); z.addEventListener('drop', e => { e.preventDefault(); z.classList.add('done'); z.textContent = 'Dropped'; });
  id('t-filter').addEventListener('input', e => { const q = e.target.value.toLowerCase(); for (const r of id('p-table').tBodies[0].rows) r.hidden = !(r.cells[1].textContent + ' ' + r.cells[2].textContent).toLowerCase().includes(q); });
  id('p-table').addEventListener('click', e => { if (e.target.matches('[data-remove]')) e.target.closest('tr').remove(); });
}
