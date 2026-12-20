function openScreen(id) {
  if (!['home', 'learn', 'mc', 'quiz', 'buildMenu', 'build', 'spinnerMenu', 'spinner'].includes(id)) return;
  document.querySelectorAll('.screen').forEach(screen => { screen.hidden = screen.id !== id; });
  window.ActivityNavigation?.refresh();
  document.getElementById({home:'home-title', learn:'learn-title', mc:'mc-title', quiz:'quiz-title', buildMenu:'build-menu-title', build:'build-title', spinnerMenu:'spinner-menu-title', spinner:'spinner-title'}[id]).focus();
  window.scrollTo(0, 0);
}
document.querySelectorAll('[data-screen]').forEach(button => {
  button.addEventListener('click', () => openScreen(button.dataset.screen));
});
const normalizeAnswer = value => value.trim().toLowerCase().replace(/[’‘]/g, "'").replace(/\s+/g, ' ');
document.querySelectorAll('[data-practice]').forEach(form => {
  const inputs = [...form.querySelectorAll('input')];
  const feedback = form.querySelector('.practice-feedback');
  form.addEventListener('submit', event => {
    event.preventDefault();
    let correct = 0;
    inputs.forEach(input => {
      const valid = input.dataset.answers.split('|').some(answer => normalizeAnswer(answer) === normalizeAnswer(input.value));
      input.classList.toggle('good', valid); input.classList.toggle('bad', !valid);
      input.setAttribute('aria-invalid', String(!valid));
      if (valid) correct++;
    });
    feedback.textContent = correct === inputs.length ? '🌟 Great job! All answers are correct!' : `${correct} of ${inputs.length} correct. Check the highlighted answers and try again.`;
  });
  form.addEventListener('reset', () => {
    inputs.forEach(input => { input.classList.remove('good', 'bad'); input.removeAttribute('aria-invalid'); });
    feedback.textContent = '';
  });
});

const quizSets = {
  plans: [
    ['Jane ___ going to paint a picture.', ['is', 'are', 'am', 'be'], 0, 'Jane is one person: use is.'],
    ['Tom and Jane ___ going to visit a museum.', ['is', 'are', 'am', 'be'], 1, 'Tom and Jane = they: use are.'],
    ['I ___ going to make a model.', ['is', 'are', 'am', 'be'], 2, 'With I, use am.'],
    ['Tom is going to ___ the guitar.', ['plays', 'playing', 'play', 'played'], 2, 'Use the base verb after going to.'],
    ['We ___ going to watch a film. We have other plans.', ['aren’t', 'isn’t', 'am not', 'don’t'], 0, 'With we, use aren’t.'],
    ['Jane ___ going to be a dancer. She wants to be an artist.', ['aren’t', 'isn’t', 'am not', 'doesn’t'], 1, 'With Jane, use isn’t.'],
    ['I ___ going to stay home. I have a plan to go out.', ['isn’t', 'aren’t', 'am not', 'don’t'], 2, 'With I, use am not.'],
    ['They are going to ___ cookies tomorrow.', ['bake', 'bakes', 'baking', 'baked'], 0, 'Use the base verb bake.'],
    ['Choose the correct sentence.', ['He going to draw.', 'He is going to draw.', 'He are going to draw.', 'He is going to draws.'], 1, 'He needs is before going to.'],
    ['When she grows up, Jane is going to ___ an artist.', ['is', 'being', 'be', 'are'], 2, 'Be is the base verb here.']
  ],
  questions: [
    ['___ Tom going to play the guitar?', ['Is', 'Are', 'Am', 'Does'], 0, 'Use Is with Tom.'],
    ['___ they going to visit the gallery?', ['Is', 'Are', 'Am', 'Do'], 1, 'Use Are with they.'],
    ['Is Jane going to paint? Yes, ___.', ['she does', 'she is', 'she going', 'she are'], 1, 'Use she is in the short answer.'],
    ['Are Tom and Jane going to sing? No, ___.', ['they isn’t', 'they don’t', 'they aren’t', 'they am not'], 2, 'Tom and Jane = they: use they aren’t.'],
    ['Are you going to dance? Yes, ___.', ['I am', 'I do', 'I going', 'I is'], 0, 'Answer Are you ...? with Yes, I am.'],
    ['___ I going to be in the show?', ['Are', 'Is', 'Am', 'Do'], 2, 'Use Am with I.'],
    ['Choose the correct question.', ['Is going to Tom paint?', 'Is Tom going to paint?', 'Tom is going to paint?', 'Does Tom going to paint?'], 1, 'Put Is before the subject.'],
    ['Is Tom going to ___ a designer?', ['be', 'is', 'being', 'are'], 0, 'Use the base verb be.'],
    ['Are we going to visit the park? No, ___.', ['we isn’t', 'we aren’t', 'we don’t', 'we am not'], 1, 'Use we aren’t.'],
    ['___ is Jane going to do tomorrow? She is going to draw.', ['What', 'Are', 'Is', 'Do'], 0, 'What asks about the action.']
  ]
};
quizSets.challenge = window.GOING_TO_CHALLENGE;
quizSets.future = window.GOING_TO_FUTURE;
const quizTitles = {plans:'Future Plans', questions:'Questions & Mix', challenge:'Read, Think & Choose', future:'Future Plans: Yes or No?'};
const reasoningSets = new Set(['challenge','future']);
function newQuizState(items) {
  return {index:0, answers:Array(items.length).fill(null), attempts:items.map(() => [])};
}
const quizStates = Object.fromEntries(Object.entries(quizSets).map(([key, items]) => [key, newQuizState(items)]));
let quizSet = 'plans';
const el = id => document.getElementById(id);
function renderQuizSource(source) {
  const box = el('quiz-source'); box.replaceChildren(); box.hidden = !source;
  if (!source) return;
  const title = document.createElement('h3'); title.textContent = source.title; box.append(title);
  if (source.text) { const text = document.createElement('p'); text.textContent = source.text; box.append(text); }
  if (source.turns) source.turns.forEach(([speaker,line]) => {
    const text = document.createElement('p'), name = document.createElement('strong');
    name.textContent = speaker + ': '; text.append(name,document.createTextNode(line)); box.append(text);
  });
  if (source.headers) {
    const wrapper = document.createElement('div'); wrapper.className = 'quiz-table-scroll'; wrapper.tabIndex = 0;
    wrapper.setAttribute('role','region'); wrapper.setAttribute('aria-label',source.title + ' table');
    const table = document.createElement('table'), caption = document.createElement('caption'); caption.textContent = source.title; table.append(caption);
    const head = document.createElement('thead'), row = document.createElement('tr');
    source.headers.forEach(text => { const cell = document.createElement('th'); cell.scope = 'col'; cell.textContent = text; row.append(cell); }); head.append(row);
    const body = document.createElement('tbody'); source.rows.forEach(cells => {
      const row = document.createElement('tr'); cells.forEach((text,i) => { const cell = document.createElement(i ? 'td' : 'th'); if (!i) cell.scope = 'row'; cell.textContent = text; row.append(cell); }); body.append(row);
    }); table.append(head,body); wrapper.append(table); box.append(wrapper);
  }
}
function renderQuiz() {
  const state = quizStates[quizSet], items = quizSets[quizSet];
  const [question, options, correct, explanation, source, hint] = items[state.index];
  const attempts = state.attempts[state.index], answer = state.answers[state.index], challenge = reasoningSets.has(quizSet);
  el('quiz-title').textContent = quizTitles[quizSet];
  el('quiz-result-actions').hidden = true;
  renderQuizSource(source);
  el('quiz-progress').textContent = `Question ${state.index + 1} of ${items.length}`;
  el('quiz-score').textContent = challenge
    ? `First try: ${state.attempts.filter((tries,i) => tries[0] === items[i][2]).length} / ${items.length}`
    : `Score: ${state.answers.filter((answer, i) => answer === items[i][2]).length} / ${items.length}`;
  el('quiz-question').replaceChildren();
  question.split(/(\bNOT\b)/).forEach(part => {
    if (part === 'NOT') { const emphasis = document.createElement('strong'); emphasis.className = 'quiz-not'; emphasis.textContent = part; el('quiz-question').append(emphasis); }
    else el('quiz-question').append(document.createTextNode(part));
  });
  el('quiz-options').replaceChildren();
  options.forEach((option, i) => {
    const button = document.createElement('button'); button.type = 'button'; button.textContent = option;
    if (answer !== null) {
      button.disabled = true;
      if (i === correct) button.className = 'correct';
      else if (attempts.includes(i)) button.className = 'wrong';
    } else if (attempts.includes(i)) {
      button.disabled = true; button.className = 'wrong';
    }
    button.addEventListener('click', () => {
      if (state.answers[state.index] !== null || attempts.includes(i)) return;
      attempts.push(i);
      if (!challenge || i === correct || attempts.length >= 2) state.answers[state.index] = i;
      renderQuiz();
      if (challenge && state.answers[state.index] === null) el('quiz-options').querySelector('button:not(:disabled)')?.focus({preventScroll:true});
      else el('quiz-next').focus({preventScroll:true});
    });
    el('quiz-options').append(button);
  });
  el('quiz-feedback').textContent = answer === null
    ? attempts.length ? '💡 Try once more. ' + hint : ''
    : (answer === correct ? attempts.length > 1 ? '✓ You got it after the hint! ' : '✓ Correct! ' : 'Let’s learn from this. Correct answer: ' + options[correct] + '. ') + explanation;
  el('quiz-prev').disabled = state.index === 0;
  el('quiz-next').disabled = false;
  el('quiz-next').textContent = state.index === items.length - 1 ? 'See Result →' : 'Next →';
}
document.querySelectorAll('[data-quiz-set]').forEach(button => button.addEventListener('click', () => { quizSet = button.dataset.quizSet; renderQuiz(); openScreen('quiz'); }));
el('quiz-prev').onclick = () => { const state = quizStates[quizSet]; if (state.index > 0) { state.index--; renderQuiz(); } };
el('quiz-next').onclick = () => {
  const state = quizStates[quizSet], items = quizSets[quizSet];
  if (state.index < items.length - 1) { state.index++; renderQuiz(); return; }
  const unanswered = state.answers.findIndex(answer => answer === null);
  if (unanswered !== -1) { state.index = unanswered; renderQuiz(); el('quiz-feedback').textContent = 'Complete this question to see your result.'; return; }
  const score = state.answers.filter((answer, i) => answer === items[i][2]).length;
  renderQuizSource(null);
  el('quiz-question').textContent = reasoningSets.has(quizSet) ? `🌟 ${quizTitles[quizSet]} — Complete!` : `🌟 Well done! Your score: ${score} / ${items.length}`;
  const firstTry = state.attempts.filter((tries,i) => tries[0] === items[i][2]).length;
  el('quiz-options').replaceChildren();
  const missed = items.length-score;
  el('quiz-feedback').textContent = reasoningSets.has(quizSet)
    ? `First try: ${firstTry} / ${items.length}. Correct after a hint: ${score-firstTry}. ` + (missed ? `Review the ${missed} question${missed===1?'':'s'} you missed and read the explanations.` : 'You got every question right. Review the clues, or try the set again!')
    : 'Review your answers, or try the set again.';
  el('quiz-result-actions').hidden = false;
  el('quiz-next').disabled = true;
};
el('quiz-review').onclick = () => { quizStates[quizSet].index = 0; renderQuiz(); el('quiz-title').focus(); };
el('quiz-restart').onclick = () => { quizStates[quizSet] = newQuizState(quizSets[quizSet]); renderQuiz(); el('quiz-title').focus(); };

const buildSets = {
  jumbled: [
    ['Make a positive sentence.', 'Jane is going to paint a picture.'],
    ['Make a positive sentence.', 'Tom is going to play the guitar.'],
    ['Make a positive sentence.', 'They are going to visit a museum.'],
    ['Make a positive sentence.', 'I am going to be an artist.'],
    ['Make a negative sentence.', 'Jane is not going to dance tonight.'],
    ['Make a negative sentence.', 'We are not going to watch a film.'],
    ['Make a negative sentence.', 'I am not going to sing today.'],
    ['Make a question.', 'Is Tom going to make a model?'],
    ['Make a question.', 'Are they going to play outside?'],
    ['Make a question.', 'Are you going to be a teacher?']
  ],
  challenge: window.GOING_TO_JUMBLED,
  change: window.GOING_TO_PICTURES
};
const buildTitles = {jumbled:'Jumbled Sentences', challenge:'Jumbled Challenge', change:'Picture Transformations'};
const capitalNames = new Set(['I','Tom','Jane','Ella','Sam','Ben','Lucy','Mia','Lily','Jack','Nora','Hugo','Sofia','Grace','Oliver','Alice','Harry','Oscar','Monday','Friday','Saturday','Sunday']);
function makeBuildState(items) {
  return {index:0, tasks:items.map(([, sentence, detail]) => {
    const tokens = detail ? sentence.replace(/[?.!]$/,'').split(' ').map(word => capitalNames.has(word) ? word : word.toLowerCase()) : sentence.split(' ');
    const words = tokens.map((text, id) => ({text, id}));
    const bank = words.map(word => word.id);
    for (let i = bank.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [bank[i], bank[j]] = [bank[j], bank[i]]; }
    return {words, bank, chosen:[], checked:false, tries:0, solved:false, hint:false};
  })};
}
const buildStates = Object.fromEntries(Object.entries(buildSets).map(([key, items]) => [key, makeBuildState(items)]));
let buildSet = 'jumbled';
function normalizeBuilt(value) {
  return value.toLowerCase().replace(/[’‘]/g,"'").replace(/\bisn't\b/g,'is not').replace(/\baren't\b/g,'are not').replace(/\bi'm\b/g,'i am').replace(/[.,?!]/g,'').replace(/\s+/g,' ').trim();
}
function buildVariants(item) {
  const [,sentence,detail] = item, variants = [sentence, ...(detail?.alternatives || [])];
  // These parallel actions have the same meaning in either order. Do not swap arbitrary clauses.
  for (const [a,b,join] of [['sing','dance','and'],['sing','dance','or']]) {
    for (const variant of [...variants]) {
      if (variant.includes(`${a} ${join} ${b}`)) variants.push(variant.replace(`${a} ${join} ${b}`,`${b} ${join} ${a}`));
    }
  }
  if (detail?.image && detail.mode === 'negative') {
    // A split infinitive can also express the negative plan.
    variants.push(sentence.replace(' not going to ', ' going to not '));
  }
  if (detail?.time) {
    for (const variant of [...variants]) {
      const plain = variant.replace(/[?.!]$/,'');
      if (plain.endsWith(' '+detail.time)) variants.push(detail.time+', '+plain.slice(0,-detail.time.length-1));
    }
  }
  if (sentence.includes(' because ')) {
    const [main,reason] = sentence.replace(/[?.!]$/,'').split(' because ');
    variants.push('Because '+reason+', '+main);
  }
  return variants.map(normalizeBuilt);
}
function isBuildCorrect(task,item) { return buildVariants(item).includes(normalizeBuilt(task.chosen.map(id => task.words[id].text).join(' '))); }
function buildFeedback(task,item) {
  const box = el('build-feedback'); box.replaceChildren(); box.className = 'build-feedback';
  if (!task.checked) return;
  const good = isBuildCorrect(task,item), [,sentence,detail] = item;
  const icon = document.createElement('span'); icon.className = 'build-feedback-icon'; icon.textContent = good ? '🌟' : '🧩'; icon.setAttribute('aria-hidden','true');
  const copy = document.createElement('div'), title = document.createElement('strong'), text = document.createElement('p');
  title.textContent = good ? 'Brilliant! You built it!' : task.chosen.length ? 'Nearly there — try another way!' : 'Your sentence is waiting!';
  const answer = normalizeBuilt(task.chosen.map(id => task.words[id].text).join(' '));
  text.textContent = good ? 'Great work with your future plan! Read your sentence out loud.'
    : !task.chosen.length ? 'Tap words from the word bank to start building.'
    : detail?.image && task.bank.length ? 'You still have words in the word bank. Use them all!'
    : detail?.mode === 'negative' && !answer.split(' ').includes('not') ? 'Look at the cross: this plan is NOT going to happen. Add not after am, is or are.'
    : detail?.mode === 'question' && !/^(am|is|are)\b/.test(answer) ? 'Turn it into a question: move am, is or are before the person.'
    : detail?.tip || 'Check the subject, am / is / are, and the words going to. Then try again!';
  copy.append(title,text);
  if (!good && detail?.image && task.chosen.length && !task.bank.length) {
    const model = document.createElement('p');
    model.textContent = 'Try this: ' + sentence;
    copy.append(model);
  }
  if (good) { const example = document.createElement('p'); example.className = 'build-correct-sentence'; const built = task.chosen.map(id => task.words[id].text).join(' ').replace(/[?.!]$/,''); example.textContent = built[0].toUpperCase()+built.slice(1)+(sentence.endsWith('?')?'?':'.'); copy.append(example); }
  box.classList.add(good ? 'build-success' : 'build-try'); box.append(icon,copy);
}
function renderBuild() {
  const state = buildStates[buildSet], task = state.tasks[state.index], item = buildSets[buildSet][state.index];
  const detail = item[2];
  const question = item[1].endsWith('?'), negative = /\bnot\b/.test(item[1]);
  el('build-mode').textContent = question ? '❓ Question · ?' : negative ? '❌ Negative · .' : '✅ Positive · .';
  const prefix = question ? item[1].match(/^(What time|What|Where|When|Why|Who|Am|Is|Are)\b/)?.[0] : item[1].split(/\s+(?:am|is|are)\b/)[0];
  el('build-play').classList.toggle('has-picture',!!detail?.image);
  el('build-title').textContent = buildTitles[buildSet];
  el('build-play').hidden = false; el('build-results').hidden = true;
  el('build-progress').textContent = `Sentence ${state.index + 1} of ${state.tasks.length}`;
  el('build-type').textContent = `⭐ ${state.tasks.filter(task => task.solved).length} / ${state.tasks.length} solved`;
  el('build-clue').textContent = item[0];
  el('build-picture-card').hidden = !detail?.image;
  if (detail?.image) {
    const image = el('build-picture'); image.src = `../vocabulary/images/week2/${detail.image}.jpg`; image.alt = detail.alt;
    el('build-picture-person').textContent = detail.subject + ' · Future plan';
    el('build-picture-mark').textContent = detail.mode === 'negative' ? '✕' : '?';
    el('build-picture-mark').className = 'build-picture-mark '+detail.mode;
    el('build-picture-mark').setAttribute('aria-label',detail.mode === 'negative' ? 'Not going to do this' : 'Ask about this plan');
    el('build-original').textContent = detail.source;
    el('build-picture-task').textContent = detail.mode === 'negative' ? '❌ This plan is NOT going to happen. Change the sentence.' : '❓ Ask a yes/no question about this plan.';
  }
  el('build-word-note').textContent = detail?.image ? 'Use all the words. Tap a word to move it back.' : 'Tap words to build your sentence. Tap a word in your sentence to send it back.';
  el('build-hint').hidden = !detail?.tip;
  el('build-hint').setAttribute('aria-expanded',String(task.hint));
  el('build-tip').hidden = !task.hint || !detail?.tip; el('build-tip').textContent = detail?.tip || '';
  const draw = (target, ids, selected) => {
    target.replaceChildren();
    ids.forEach((id,position) => {
      const button = document.createElement('button'); button.type = 'button'; button.className = 'word'; button.textContent = task.words[id].text;
      if (selected && detail?.image && position === 0) button.textContent = button.textContent[0].toUpperCase()+button.textContent.slice(1);
      if (!selected && task.words[id].text.toLowerCase() === (prefix || '').split(' ')[0].toLowerCase()) button.textContent = task.words[id].text[0].toUpperCase()+task.words[id].text.slice(1);
      button.addEventListener('click', () => {
        if (selected) { task.chosen = task.chosen.filter(value => value !== id); task.bank.push(id); }
        else { task.bank = task.bank.filter(value => value !== id); task.chosen.push(id); }
        task.checked = false; task.solved = false; renderBuild();
      });
      target.append(button);
    });
  };
  draw(el('build-bank'), task.bank, false); draw(el('build-answer'), task.chosen, true);
  buildFeedback(task,item);
  el('build-prev').disabled = state.index === 0;
  el('build-next').textContent = state.index === state.tasks.length - 1 ? 'See My Stars ⭐' : 'Next →';
}
document.querySelectorAll('[data-build-set]').forEach(button => button.addEventListener('click', () => { buildSet = button.dataset.buildSet; renderBuild(); openScreen('build'); }));
el('build-check').onclick = () => { const state = buildStates[buildSet], task = state.tasks[state.index]; task.checked = true; task.tries++; task.solved = isBuildCorrect(task,buildSets[buildSet][state.index]); renderBuild(); };
el('build-reset').onclick = () => { const state = buildStates[buildSet], task = state.tasks[state.index]; task.bank.push(...task.chosen); task.chosen = []; task.checked = false; task.solved = false; renderBuild(); };
el('build-hint').onclick = () => { const task = buildStates[buildSet].tasks[buildStates[buildSet].index]; task.hint = !task.hint; renderBuild(); };
el('build-prev').onclick = () => { const state = buildStates[buildSet]; if (state.index > 0) { state.index--; renderBuild(); } };
el('build-next').onclick = () => {
  const state = buildStates[buildSet];
  if (state.index < state.tasks.length - 1) { state.index++; renderBuild(); return; }
  el('build-play').hidden = true; el('build-results').hidden = false;
  const solved = state.tasks.filter(task => task.solved).length;
  el('build-result-score').textContent = `⭐ ${solved} / ${state.tasks.length} sentences solved!`;
  el('build-result-copy').textContent = solved === state.tasks.length ? 'Amazing sentence building! Your future plans are ready to share.' : 'Good effort! Go back to any unfinished sentences and collect more stars.';
};
el('build-review').onclick = () => { const state = buildStates[buildSet]; const index = state.tasks.findIndex(task => !task.solved); state.index = index < 0 ? 0 : index; renderBuild(); };
el('build-restart').onclick = () => { buildStates[buildSet] = makeBuildState(buildSets[buildSet]); renderBuild(); };
