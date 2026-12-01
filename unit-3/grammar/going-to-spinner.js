(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const sets = {
    review:{title:'Grammar Mix',questions:window.GOING_TO_REVIEW},
    chat:{title:'Future Chat',questions:window.GOING_TO_CHAT},
    detective:{title:'Sentence Lab',questions:window.GOING_TO_SENTENCE_SPIN}
  };
  const states = Object.fromEntries(Object.keys(sets).map(key => [key,{removed:new Set(),last:null,decision:null,rotation:0}]));
  const wheel = $('question-wheel'), dialog = $('spin-dialog');
  const colors = ['#ffd470','#9edfea','#d2b5f5','#ffaec5','#b8e0b1'];
  let selected = 'review', busy = false, animation = null, run = 0;
  const state = () => states[selected];
  const active = () => sets[selected].questions.map((_,i) => i).filter(i => !state().removed.has(i));
  function drawWheel() {
    const ids = active(), step = 360/(ids.length || 1);
    wheel.replaceChildren(); state().rotation = 0; wheel.style.transform = 'rotate(0deg)';
    wheel.classList.toggle('many-questions',ids.length>16);
    wheel.style.background = ids.length ? `conic-gradient(from ${-step/2}deg, ${ids.map((_,i) => `${colors[i%colors.length]} ${i*step}deg ${(i+1)*step}deg`).join(',')})` : '#e5e8f0';
    ids.forEach((index,i) => {
      const question = sets[selected].questions[index], label = document.createElement('span'); label.className = 'question-wheel-label';
      label.style.setProperty('--angle',`${i*step}deg`); label.style.setProperty('--counter-angle',`${-i*step}deg`);
      const number = document.createElement('b'); number.textContent = index+1;
      const tag = document.createElement('span'); tag.textContent = ids.length>16 ? question.icon : question.tag;
      label.append(number,tag); wheel.append(label);
    });
  }
  function updateStatus() {
    const count = active().length, pending = state().last !== null && state().decision === null;
    $('spin-status').textContent = busy ? 'Spinning… What will you get?' : !count ? '🌈 All questions removed! Start again whenever you like.' : pending ? 'Your question is ready! Choose Keep it or Remove it.' : `${count} questions on the wheel · ${state().removed.size} removed`;
    $('spin-start').disabled = busy || !count || pending;
    $('spin-reset').disabled = busy;
    $('spin-last').disabled = busy;
    $('spin-last').hidden = state().last === null;
    $('spin-last').textContent = pending ? '💬 Open My Question' : '💬 Last Question';
  }
  function stopSpin() {
    run++;
    if (animation) { animation.cancel(); animation = null; }
    busy = false; updateStatus();
  }
  function reset() {
    stopSpin(); states[selected] = {removed:new Set(),last:null,decision:null,rotation:0};
    drawWheel(); updateStatus();
  }
  function renderDecision() {
    const decision = state().decision;
    $('spin-keep').disabled = decision !== null;
    $('spin-remove').disabled = decision !== null;
    $('spin-decision-label').textContent = decision === 'keep' ? '🪃 Kept on the wheel!' : decision === 'remove' ? '👋 Removed from the wheel!' : 'What shall we do with this question?';
    updateStatus();
  }
  function showQuestion() {
    const question = sets[selected].questions[state().last]; if (!question) return;
    $('spin-question-number').textContent = `${sets[selected].title.toUpperCase()} · QUESTION ${state().last+1}`;
    $('spin-question-icon').textContent = question.icon;
    $('spin-question-title').textContent = question.title;
    $('spin-question-context').hidden = !question.context;
    $('spin-question-context').textContent = question.context || '';
    $('spin-question-context').classList.toggle('spin-word-clues',selected === 'detective');
    $('spin-question-prompt').textContent = question.prompt;
    $('spin-follow-up').hidden = !question.followUp;
    $('spin-follow-up').textContent = question.followUp || '';
    $('spin-answer-text').textContent = question.answer;
    $('spin-answer-label').textContent = question.example ? 'ONE POSSIBLE ANSWER · YOUR ANSWER CAN BE DIFFERENT' : 'ANSWER';
    $('spin-answer').hidden = true;
    $('spin-reveal').textContent = question.example ? '👀 Show an Example' : '👀 Show Answer';
    $('spin-reveal').setAttribute('aria-expanded','false');
    renderDecision(); dialog.showModal(); $('spin-reveal').focus();
  }
  async function spin() {
    if (busy || !active().length || (state().last !== null && state().decision === null)) return;
    busy = true; updateStatus();
    const ids = active(), candidates = ids.length>1 ? ids.filter(index => index!==state().last) : ids;
    const index = candidates[Math.floor(Math.random()*candidates.length)];
    const end = state().rotation+1800+(((360-ids.indexOf(index)*360/ids.length)%360-state().rotation%360+360)%360);
    const token = ++run, start = state().rotation;
    const spinAnimation = wheel.animate([{transform:`rotate(${start}deg)`},{transform:`rotate(${end}deg)`}],{
      duration:matchMedia('(prefers-reduced-motion: reduce)').matches ? 700 : 3600,
      easing:'cubic-bezier(.12,.65,.12,1)',fill:'forwards'
    });
    animation = spinAnimation;
    try { await spinAnimation.finished; } catch { return; }
    if (token !== run || $('spinner').hidden) return;
    wheel.style.transform = `rotate(${end}deg)`; spinAnimation.cancel(); animation = null;
    state().rotation = end; state().last = index; state().decision = null;
    busy = false; updateStatus(); showQuestion();
  }
  document.querySelectorAll('[data-spinner-set]').forEach(button => button.addEventListener('click',() => {
    stopSpin(); selected = button.dataset.spinnerSet;
    $('spinner-title').textContent = sets[selected].title+' 🎡';
    $('spin-kicker').textContent = `BE GOING TO · ${sets[selected].questions.length} QUESTIONS`;
    $('spin-description').textContent = selected==='chat' ? 'Talk about your future! Say your answer, then ask a friend.' : selected==='detective' ? 'Build a sentence from the clues. Add going to, make it negative, or ask a question!' : 'Spin, practise your grammar, and say your answer!';
    drawWheel(); updateStatus(); window.openScreen('spinner');
  }));
  $('spin-start').addEventListener('click',spin);
  $('spin-reset').addEventListener('click',reset);
  $('spin-last').addEventListener('click',showQuestion);
  $('spin-keep').addEventListener('click',() => {
    if (state().decision !== null) return;
    state().decision = 'keep'; renderDecision(); dialog.close();
    document.querySelector('.question-wheel-wrap').scrollIntoView({block:'center'});
  });
  $('spin-remove').addEventListener('click',() => {
    if (state().decision !== null) return;
    state().removed.add(state().last); state().decision = 'remove';
    drawWheel(); renderDecision(); dialog.close();
    document.querySelector('.question-wheel-wrap').scrollIntoView({block:'center'});
  });
  $('spin-close').addEventListener('click',() => dialog.close());
  dialog.addEventListener('keydown',event => { if (event.key==='Escape') { event.preventDefault(); dialog.close(); } });
  dialog.addEventListener('close',() => { if (!busy) (state().last!==null && state().decision===null ? $('spin-last') : active().length ? $('spin-start') : $('spin-reset')).focus({preventScroll:true}); });
  $('spin-reveal').addEventListener('click',() => {
    const show = $('spin-answer').hidden; $('spin-answer').hidden = !show;
    $('spin-reveal').setAttribute('aria-expanded',String(show));
    $('spin-reveal').textContent = show ? '🙈 Hide Answer' : sets[selected].questions[state().last].example ? '👀 Show an Example' : '👀 Show Answer';
  });
  new MutationObserver(() => { if ($('spinner').hidden && busy) stopSpin(); }).observe($('spinner'),{attributes:true,attributeFilter:['hidden']});
  drawWheel(); updateStatus();
})();
