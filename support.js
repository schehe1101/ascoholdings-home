/* 지원사업 카드 그리기 — 메인(#support-preview)과 지원사업 페이지(#support-list) 공용
 * 공고 목록은 ascowork 가 매일 8시·18시에 모은 것을 공개용 주소에서 읽어 옴.
 * 못 읽으면(서버 점검 등) support-data.js 의 목록을 쓰고, 그것도 비어 있으면 안내 문구와 기업마당 링크를 보여 줌. */
const SUPPORT_API = 'https://ascowork.com/api/public/support';

function drawSupport(items, updated, failed) {
  const all = (items || []).filter((s) => s.kind !== '모집');
  const todayKST = () => new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10);
  const today = todayKST();
  const days = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 864e5);
  const fmt = (d) => d.slice(2).replaceAll('-', '.');
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const isOpen = (s) => !s.end || s.end >= today;
  const askHref = document.body.dataset.askHref || '#ask';

  const card = (s) => {
    const left = s.end ? days(today, s.end) : null;
    const notYet = s.start && s.start > today;
    const badge = !s.end ? '<span class="sp__badge">기간은 원문 확인</span>'
      : !isOpen(s) ? '<span class="sp__badge sp__badge--off">마감</span>'
      : notYet ? '<span class="sp__badge">접수 예정</span>'
      : left === 0 ? '<span class="sp__badge sp__badge--hot">오늘 마감</span>'
      : `<span class="sp__badge${left <= 7 ? ' sp__badge--hot' : ''}">D-${left}${left <= 7 ? ' 마감 임박' : ''}</span>`;
    return `<article class="sp stock">
      <div class="sp__top">${badge}<span class="sp__org">${esc(s.org)}</span></div>
      <h3 class="sp__title">${esc(s.title)}</h3>
      ${s.summary ? `<p class="sp__sum">${esc(s.summary)}</p>` : ''}
      <dl class="sp__meta"><div><dt>신청 기간</dt><dd>${s.start || s.end ? `${s.start ? fmt(s.start) : ''} ~ ${s.end ? fmt(s.end) : '예산 소진 시'}` : '공고 원문에서 확인'}</dd></div><div><dt>관련 서비스</dt><dd>${s.services.map(esc).join(', ')}</dd></div></dl>
      <div class="sp__acts"><a class="link" href="${esc(s.url)}" target="_blank" rel="noopener">공고 원문 보기</a><a class="sp__ask" href="${askHref}">신청 도와드려요</a></div>
    </article>`;
  };
  const byEnd = (a, b) => (a.end || '9999').localeCompare(b.end || '9999');

  // 메인 페이지: 접수 중 가운데 마감이 가까운 3개
  const prev = document.getElementById('support-preview');
  if (prev) {
    const open = all.filter(isOpen).sort(byEnd).slice(0, 3);
    prev.innerHTML = open.length ? open.map(card).join('') : `<p class="sp__empty">${failed ? '공고 목록을 불러오지 못했습니다. 잠시 후 다시 확인해 주세요.' : '지금 접수 중인 공고가 없습니다. 새 공고는 매일 확인해 올립니다.'}</p>`;
  }

  // 지원사업 페이지: 탭 + 분야
  const list = document.getElementById('support-list');
  if (list) {
    let tab = 'open', field = '전체';
    const tabs = document.querySelectorAll('[data-tab]'), chips = document.querySelectorAll('[data-field]');
    const count = document.getElementById('support-count');
    const draw = () => {
      let rows = all.filter((s) => (tab === 'open' ? isOpen(s) : !isOpen(s)));
      if (field !== '전체') rows = rows.filter((s) => s.services.includes(field));
      rows.sort(tab === 'open' ? byEnd : (a, b) => b.end.localeCompare(a.end));
      list.innerHTML = rows.length ? rows.map(card).join('') : `<p class="sp__empty">${failed ? '공고 목록을 불러오지 못했습니다. 잠시 후 다시 확인해 주시거나 <a class="link" href="https://www.bizinfo.go.kr" target="_blank" rel="noopener">기업마당</a>에서 직접 보실 수 있습니다.' : tab === 'open' ? '조건에 맞는 접수 중 공고가 없습니다.' : '마감된 공고가 없습니다.'}</p>`;
      if (count) count.textContent = `${rows.length}건`;
      tabs.forEach((b) => b.setAttribute('aria-selected', String(b.dataset.tab === tab)));
      chips.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.field === field)));
    };
    tabs.forEach((b) => b.addEventListener('click', () => { tab = b.dataset.tab; draw(); }));
    chips.forEach((b) => b.addEventListener('click', () => { field = b.dataset.field; draw(); }));
    draw();
  }
  document.querySelectorAll('[data-support-updated]').forEach((el) => { el.textContent = fmt(updated || today); });
}

(async () => {
  if (!document.getElementById('support-preview') && !document.getElementById('support-list')) return;
  // 불러오는 동안 빈 칸 대신 안내
  ['support-preview', 'support-list'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.innerHTML = '<p class="sp__empty" role="status">공고를 불러오는 중입니다.</p>';
  });
  try {
    // 브라우저에 저장해 둔 옛 목록을 쓰지 않고 늘 ascowork 에 새로 물어봄 (관리센터에서 숨기면 바로 반영)
    const res = await fetch(SUPPORT_API, { cache: 'no-store', signal: AbortSignal.timeout(8000) });
    if (!res.ok) throw new Error(String(res.status));
    const data = await res.json();
    drawSupport(data.items, data.updated, false);
  } catch {
    const backup = window.SUPPORT || [];
    drawSupport(backup, window.SUPPORT_UPDATED, backup.length === 0);
  }
})();
