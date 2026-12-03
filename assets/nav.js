/* =====================================================================
   BROWSER BACK / FORWARD
   Every screen or folder a student opens becomes a browser-history entry,
   so the phone/browser Back button steps back one screen inside the portal
   (folder → parent folder → home) and only the last Back leaves the site.
   Forward works the same way. While a timed test or a running group
   session is open, Back is blocked so the attempt is not lost by mistake.
   ===================================================================== */
(function(){
  const TRANSIENT = new Set(['login', 'instructions', 'exam']);   // replaced, never kept as their own step
  let RESTORING = false;   // re-drawing a screen because of Back/Forward: don't touch history
  let SKIP = false;        // we called history.back() ourselves: the screen is already drawn

  const clone = o => o ? JSON.parse(JSON.stringify(o)) : o;
  const keyOf = st => !st ? '' : st.scr === 'papers' ? 'papers:' + JSON.stringify(st.view || {}) : st.scr;
  const cur = () => (history.state && history.state.tp) ? history.state : null;

  function record(id){
    const st = { tp: 1, scr: id, view: id === 'papers' ? clone(VIEW) : null };
    st.k = keyOf(st);
    const c = cur();
    if(!c){ st.pk = ''; history.replaceState(st, ''); return; }
    if(c.k === st.k){ st.pk = c.pk; history.replaceState(st, ''); return; }            // same place, refreshed
    if(c.pk && c.pk === st.k){ SKIP = true; history.back(); return; }               // in-app "← Back" = browser Back
    if(id === 'login' || TRANSIENT.has(c.scr)){ st.pk = c.pk; history.replaceState(st, ''); return; }
    st.pk = c.k; history.pushState(st, '');
  }

  const baseShow = window.show;
  window.show = function(id){
    baseShow(id);
    if(!RESTORING){ try{ record(id); }catch(e){} }
  };

  const active = id => { const el = document.getElementById(id); return !!(el && el.classList.contains('active')); };
  const inExam = () => active('exam') && typeof S !== 'undefined' && S && !S.submitted;
  const inGroupRun = () => active('group') && typeof GS !== 'undefined' && GS && GS.view === 'run' && GS.me && !GS.me.done;

  function stay(st, msg){ history.pushState(st, ''); if(msg) toast(msg, 4000); }

  window.addEventListener('popstate', e => {
    if(SKIP){ SKIP = false; return; }
    const st = e.state;
    if(!st || !st.tp) return;
    const here = { tp: 1, scr: document.querySelector('.screen.active')?.id };

    /* guards: never drop a running attempt */
    if(inExam()){
      if(typeof closeModal === 'function') closeModal();
      here.k = 'exam'; here.pk = st.k;
      return stay(here, '⏳ Test चल रहा है — बाहर जाने के लिए पहले Submit करें।');
    }
    if(inGroupRun()){
      here.k = 'group'; here.pk = st.k;
      return stay(here, 'Submit your sheet first (or keep solving) — the session is running.');
    }

    /* leaving a screen: tidy up exactly like its own "← Back" button does */
    if(active('sheet') && typeof SH !== 'undefined' && SH && SH.run && typeof setRun === 'function') setRun(false);
    if(active('pyq') && typeof pyqDrawer === 'function') pyqDrawer(false);
    if(active('group') && st.scr !== 'group' && typeof GS !== 'undefined'){
      if(typeof gsStopPoll === 'function') gsStopPoll();
      GS = null; const gst = document.getElementById('gsStat'); if(gst) gst.hidden = true;
    }

    RESTORING = true;
    try{
      if(typeof USER === 'undefined' || !USER){        // logged out: old steps can't be reopened
        baseShow('login'); history.replaceState({ tp: 1, scr: 'login', k: 'login', pk: '' }, ''); return;
      }
      switch(st.scr){
        case 'papers':
          VIEW = clone(st.view) || { level: 'home' }; renderPapers(); show('papers'); break;
        case 'exam':
          if(typeof S !== 'undefined' && S && S.submitted) show('result');
          else { VIEW = { level: 'home' }; renderPapers(); show('papers'); }
          break;
        case 'group':
          if(typeof openGroupStudy === 'function') openGroupStudy(); else show('group'); break;
        case 'pyq':
          if(typeof PQ !== 'undefined' && PQ) show('pyq');
          else { VIEW = { level: 'home' }; renderPapers(); show('papers'); }
          break;
        case 'login':
          VIEW = { level: 'home' }; renderPapers(); show('papers'); break;   // logged in: home instead of login
        default:
          show(st.scr);                                   // instructions, result, solutions, sheet: still drawn
      }
    } finally { RESTORING = false; }
  });

  /* this page load starts a fresh history step */
  try{ history.replaceState({ tp: 1, scr: 'login', k: 'login', pk: '' }, ''); }catch(e){}
})();
