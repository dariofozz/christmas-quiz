(() => {
  'use strict';

  const STORAGE_KEY = 'christmas-family-quiz-v1';
  const DB_NAME = 'christmas-family-quiz';
  const DB_VERSION = 1;
  const STORE_NAME = 'family-photos';
  const PHOTO_META_KEY = 'christmas-overfossmyth-photo-meta-v1';
  const teamColors = ['#9b5145', '#437b60', '#577a9b', '#a97d3f', '#81709a', '#587f83'];
  const suggestedNames = ['The Jingle Belles', 'Quizmas Crackers', 'The Sleigh Riders', 'Silent Knights', 'The Mistletoe Mob', 'The Tinsel Tacticians'];
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const initialState = {
    schema: 3,
    teams: suggestedNames.slice(0, 4).map((name, index) => ({ name, color: teamColors[index], score: 0 })),
    roundScores: quizRounds.map(() => []),
    currentIndex: 0,
    started: false,
    paused: false,
    finished: false,
    revealed: false,
    roundAnswersRevealed: false
  };
  let state = loadState();
  let dbPromise;
  let storedPhotos = [];
  let objectUrls = [];
  let toastTimer;
  let qrTimer;
  let previewPhotoIndex = 0;
  let lastQuizView = 'quizView';

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
      if (!saved || !Array.isArray(saved.teams)) return structuredClone(initialState);
      const teams = saved.teams.slice(0, 6).map((team, index) => ({
        name: String(team.name || `Team ${index + 1}`).slice(0, 32),
        color: /^#[0-9a-f]{6}$/i.test(team.color) ? team.color : teamColors[index % teamColors.length],
        score: Number.isFinite(Number(team.score)) ? Number(team.score) : 0
      }));
      while (teams.length < 2) teams.push({ name: suggestedNames[teams.length], color: teamColors[teams.length], score: 0 });
      const roundScores = quizRounds.map((round, roundIndex) => teams.map((team, teamIndex) => {
        const savedRound = Array.isArray(saved.roundScores?.[roundIndex]) ? saved.roundScores[roundIndex] : [];
        const value = Number(savedRound[teamIndex]);
        return Number.isFinite(value) ? Math.max(0, value) : 0;
      }));
      const total = quizRounds.reduce((sum, round) => sum + round.questions.length, 0);
      const isCurrentEdition = saved.schema === 3;
      return {
        teams,
        roundScores,
        schema: 3,
        currentIndex: isCurrentEdition ? Math.max(0, Math.min(total - 1, Number(saved.currentIndex) || 0)) : 0,
        started: isCurrentEdition ? Boolean(saved.started) : false,
        paused: false,
        finished: isCurrentEdition ? Boolean(saved.finished) : false,
        revealed: false,
        roundAnswersRevealed: false
      };
    } catch (error) {
      console.warn('Could not read saved quiz state.', error);
      return structuredClone(initialState);
    }
  }

  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
    catch (error) { notify('Could not save quiz progress. Check browser storage space.'); console.error(error); }
  }

  function openDatabase() {
    if (!('indexedDB' in window)) return Promise.reject(new Error('This browser does not support local photo storage.'));
    if (!dbPromise) dbPromise = new Promise((resolve, reject) => {
      const request = indexedDB.open(DB_NAME, DB_VERSION);
      request.onupgradeneeded = () => {
        const database = request.result;
        if (!database.objectStoreNames.contains(STORE_NAME)) {
          const store = database.createObjectStore(STORE_NAME, { keyPath: 'id' });
          store.createIndex('order', 'order', { unique: false });
        }
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error || new Error('Photo storage could not be opened.'));
      request.onblocked = () => reject(new Error('Photo storage is busy in another tab. Close the other quiz tab and try again.'));
    });
    return dbPromise;
  }

  async function photoRequest(mode, action) {
    const database = await openDatabase();
    return new Promise((resolve, reject) => {
      const transaction = database.transaction(STORE_NAME, mode);
      const request = action(transaction.objectStore(STORE_NAME));
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error || new Error('Photo storage request failed.'));
      transaction.onabort = () => reject(transaction.error || new Error('Photo storage transaction failed.'));
    });
  }

  async function getPhotos() {
    try {
      storedPhotos = (await photoRequest('readonly', store => store.getAll())).sort((a, b) => a.order - b.order);
    } catch (error) {
      storedPhotos = [];
      console.error(error);
      notify(error.message || 'Family photos could not be loaded.');
    }
    return storedPhotos;
  }

  function changeView(viewId) {
    $$('.view').forEach(view => view.classList.toggle('active', view.id === viewId));
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (viewId === 'teamsView') renderTeamEditor();
    if (viewId === 'photosView') renderPhotos();
    if (viewId === 'lobbyView') renderLobby();
    if (viewId === 'quizView') { lastQuizView = 'quizView'; renderQuestion(); }
    if (viewId === 'leaderboardView') renderLeaderboard();
    if (viewId === 'resultsView') renderResults();
    if (viewId === 'guestView') renderGuest();
  }

  function notify(message) {
    const toast = $('#toast');
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 3000);
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
  }

  function renderTeamEditor() {
    $('#teamEditor').innerHTML = state.teams.map((team, index) => `
      <div class="team-row" data-team="${index}">
        <input aria-label="Team ${index + 1} colour" class="team-color" type="color" value="${escapeHtml(team.color)}" style="background:${escapeHtml(team.color)};border:0;padding:0;width:17px;height:34px;border-radius:9px;cursor:pointer">
        <input class="team-name-input" aria-label="Team ${index + 1} name" maxlength="32" value="${escapeHtml(team.name)}" placeholder="Team name">
        <button class="remove-team" data-remove="${index}" aria-label="Remove ${escapeHtml(team.name)}" ${state.teams.length <= 2 ? 'disabled' : ''}>×</button>
      </div>`).join('');
    $('#addTeamBtn').disabled = state.teams.length >= 6;
    $('#addTeamBtn').textContent = state.teams.length >= 6 ? '✓ Maximum teams reached' : '＋ Add a team';
  }

  function renderLobby() {
    $('#lobbyTeams').innerHTML = state.teams.map((team, index) => `<article class="lobby-team"><i class="team-color" style="background:${escapeHtml(team.color)}"></i><div><h3>${escapeHtml(team.name)}</h3><small>TEAM ${String(index + 1).padStart(2, '0')}</small></div></article>`).join('');
    $('#roundList').innerHTML = quizRounds
      .filter(round => round.title !== 'Picture Round')
      .map((round, index) => {
        const roundKind = round.familyPhotoRound ? ' · 11 photos' : ` · ${round.questions.length} questions`;
        return `<div class="round-preview"><span>${String(index + 1).padStart(2, '0')}</span>${escapeHtml(round.title)}<small>${escapeHtml(roundKind)}</small></div>`;
      }).join('');
    updateQrCodes();
  }

  async function renderPhotos() {
    const photos = await getPhotos();
    const photoRound = quizRounds.find(round => round.familyPhotoRound);
    const meta = loadPhotoMeta();
    $('#photoCount').textContent = `${Math.min(photos.length, 11)} indexed + 11 bundled`;
    objectUrls.forEach(url => URL.revokeObjectURL(url));
    objectUrls = [];
    $('#photoGrid').innerHTML = Array.from({ length: 11 }, (_, index) => {
      const bundled = photoRound.questions[index];
      const override = photos[index];
      let preview;
      if (override) {
        const url = URL.createObjectURL(override.blob);
        objectUrls.push(url);
        preview = `<img src="${url}" alt="Family photo ${index + 1} override preview">`;
      } else {
        preview = `<img src="${bundled.image}" alt="Family photo ${index + 1} preview">`;
      }
      const safeQuestion = escapeHtml(meta[index]?.question ?? bundled.question);
      const safeAnswer = escapeHtml(meta[index]?.answer ?? bundled.answer ?? '');
      const safeClue = escapeHtml(meta[index]?.clue ?? bundled.explanation ?? '');
      const id = override?.id || '';
      return `<article class="photo-card" data-photo-index="${index}"><div class="photo-preview">${preview}</div><div class="photo-fields"><div class="photo-card-tools"><span>PHOTO ${String(index + 1).padStart(2, '0')} · BUNDLED</span><div>${override ? `<button data-photo-move="up" data-id="${escapeHtml(id)}" aria-label="Move photo up">↑</button><button data-photo-move="down" data-id="${escapeHtml(id)}" aria-label="Move photo down">↓</button><button data-photo-remove="${escapeHtml(id)}">Remove override</button>` : '<label class="text-link">＋ Replace<input type="file" accept="image/jpeg,image/png,image/webp" data-photo-replace="' + index + '" hidden></label>'}</div></div><input data-photo-field="question" data-photo-index="${index}" data-id="${escapeHtml(id)}" value="${safeQuestion}" placeholder="Question or clue" aria-label="Question for photo ${index + 1}"><input data-photo-field="answer" data-photo-index="${index}" data-id="${escapeHtml(id)}" value="${safeAnswer}" placeholder="Correct answer" aria-label="Answer for photo ${index + 1}"><input data-photo-field="clue" data-photo-index="${index}" data-id="${escapeHtml(id)}" value="${safeClue}" placeholder="Extra clue (optional)" aria-label="Extra clue for photo ${index + 1}"></div></article>`;
    }).join('');
    $('#photoGrid').querySelectorAll('.photo-fields input[data-photo-field]').forEach(input => { if (!input.dataset.id) input.disabled = true; });
  }

  function renderGuest() {
    const params = new URLSearchParams(location.search);
    let names = [];
    try { names = JSON.parse(params.get('teams') || '[]'); } catch { names = []; }
    $('#guestTeams').innerHTML = names.length ? names.map((name, index) => `<div class="guest-team"><i style="background:${teamColors[index % teamColors.length]}"></i>${escapeHtml(name)}</div>`).join('') : '<p class="muted">The host is setting up the teams. Ask them to refresh the QR code.</p>';
    const roundNo = Number(params.get('round'));
    $('#guestRound').textContent = roundNo > 0 && roundNo <= quizRounds.length ? `Round ${roundNo} · ${quizRounds[roundNo - 1].title}` : 'The quiz is getting ready';
  }

  function locateQuestion(index) {
    let start = 0;
    for (let roundIndex = 0; roundIndex < quizRounds.length; roundIndex += 1) {
      const round = quizRounds[roundIndex];
      if (index < start + round.questions.length) return { round, roundIndex, question: round.questions[index - start], questionIndex: index - start, roundStart: start };
      start += round.questions.length;
    }
    return null;
  }

  function allQuestionsCount() { return quizRounds.reduce((sum, round) => sum + round.questions.length, 0); }

  async function renderQuestion() {
    const found = locateQuestion(state.currentIndex);
    if (!found) return;
    const { round, roundIndex, question, questionIndex } = found;
    const total = allQuestionsCount();
    $('#quizRoundLabel').textContent = `ROUND ${String(roundIndex + 1).padStart(2, '0')}`;
    $('#quizRoundName').textContent = round.title.toUpperCase();
    $('#questionCounter').textContent = `QUESTION ${String(state.currentIndex + 1).padStart(2, '0')} / ${total}`;
    $('#difficultyBadge').textContent = question.difficulty === 'challenging' ? 'CHALLENGE' : question.difficulty.toUpperCase();
    $('#progressBar').style.width = `${((state.currentIndex + 1) / total) * 100}%`;
    $('#pauseStatus').textContent = state.paused ? 'PAUSED' : '';
    $('#pauseBtn').innerHTML = state.paused ? '▶ &nbsp; Resume' : 'Ⅱ &nbsp; Pause';
    $('#prevQuestionBtn').disabled = state.currentIndex === 0 || state.paused;
    const isEndOfRound = questionIndex === round.questions.length - 1;
    const perQuestionReveal = isPerQuestionRevealRound(round);
    $('#prevQuestionBtn').disabled = state.currentIndex === 0 || state.paused;
    if (perQuestionReveal) {
      $('#revealBtn').hidden = false;
      $('#revealBtn').textContent = 'Reveal answer';
      $('#revealBtn').disabled = state.paused || state.revealed;
      $('#nextQuestionBtn').disabled = state.paused || !state.revealed;
    } else if (isEndOfRound) {
      $('#revealBtn').hidden = false;
      $('#revealBtn').textContent = 'Reveal round answers';
      $('#revealBtn').disabled = state.paused || state.revealed;
      $('#nextQuestionBtn').disabled = state.paused || !state.revealed;
    } else {
      $('#revealBtn').hidden = true;
      $('#revealBtn').disabled = true;
      $('#nextQuestionBtn').disabled = state.paused;
    }
    $('#skipQuestionBtn').disabled = state.paused;
    $('#skipRoundBtn').disabled = state.paused;
    $('#nextQuestionBtn').innerHTML = state.currentIndex === total - 1 ? 'Finish quiz <span>→</span>' : 'Next question <span>→</span>';
    $('#roundEndActions').classList.toggle('hidden', !isEndOfRound || !state.revealed);
    $('#nextRoundBtn').classList.toggle('hidden', roundIndex === quizRounds.length - 1);
    $('#showScoresBtn').textContent = roundIndex === quizRounds.length - 1 ? 'View final scores' : 'View leaderboard';
    let photo = null;
    if (round.familyPhotoRound) {
      const photos = await getPhotos();
      photo = photos[questionIndex];
    }
    let questionText = question.question;
    let answer = question.answer;
    let explanation = question.explanation;
    let visualMarkup = '';
    let options = question.options;
    if (round.familyPhotoRound) {
      const meta = loadPhotoMeta()[questionIndex] || {};
      questionText = meta.question || questionText;
      answer = meta.answer || answer || 'Set the answer in Photo Manager';
      explanation = meta.clue || explanation;
      if (photo) {
        questionText = meta.question || photo.question || questionText;
        answer = meta.answer || photo.answer || answer;
        explanation = meta.clue || photo.clue || explanation;
        const url = URL.createObjectURL(photo.blob);
        objectUrls.push(url);
        const revealImage = state.revealed && question.revealImage ? question.revealImage : url;
        visualMarkup = `<img class="family-picture" src="${revealImage}" alt="Family photo question ${questionIndex + 1}">`;
      } else {
        const imageSource = state.revealed && question.revealImage ? question.revealImage : question.image;
        visualMarkup = `<img class="family-picture" src="${imageSource}" alt="Family photo question ${questionIndex + 1}">`;
      }
      if (state.revealed && question.revealImage) visualMarkup += '<p class="visual-caption">Reveal photograph</p>';
    } else if (question.type === 'picture') {
      if (question.flag) {
        visualMarkup = `<div class="flag-visual"><img src="${question.flag}" alt="${escapeHtml(question.visualLabel)}"></div><p class="visual-caption">${escapeHtml(question.visualLabel)}</p>`;
      } else {
        visualMarkup = `<div class="picture-visual" role="img" aria-label="${escapeHtml(question.visualLabel)}">${question.visual}</div><p class="visual-caption">${escapeHtml(question.visualLabel)}</p>`;
      }
    }
    const optionMarkup = options?.length ? `<div class="question-options">${options.map((option, i) => `<div class="option" data-option="${escapeHtml(option)}"><b>${String.fromCharCode(65 + i)}</b>${escapeHtml(option)}</div>`).join('')}</div>` : '';
    $('#questionCard').innerHTML = `${visualMarkup}<p class="question-text">${escapeHtml(questionText)}</p>${round.subtitle && questionIndex === 0 ? `<p class="question-subtitle">${escapeHtml(round.subtitle)}</p>` : ''}${optionMarkup}`;
    const reveal = $('#answerReveal');
    reveal.classList.toggle('hidden', !state.revealed || !perQuestionReveal);
    reveal.innerHTML = `<span class="revealed-tag">ANSWER REVEALED</span><strong>${escapeHtml(answer)}</strong>${explanation ? `<p>${escapeHtml(explanation)}</p>` : ''}${question.type === 'bonus' ? '<p>Up to 5 points — award the team\'s agreed wager.</p>' : ''}`;
    if (state.revealed && options) $$('.option', $('#questionCard')).forEach(option => { if (option.dataset.option.toLowerCase() === String(answer).toLowerCase()) option.style.borderColor = '#8db391'; });
    renderLiveScores();
    if (questionIndex === 0) updateQrCodes();
    saveState();
  }

  function renderLiveScores() {
    $('#liveScores').innerHTML = [...state.teams].sort((a, b) => b.score - a.score).map(team => `<div class="score-team"><i class="team-color" style="background:${escapeHtml(team.color)}"></i><span class="score-team-name">${escapeHtml(team.name)}</span><b>${team.score}</b></div>`).join('');
  }

  function sortedTeams() { return state.teams.map((team, index) => ({ ...team, originalIndex: index })).sort((a, b) => b.score - a.score || a.originalIndex - b.originalIndex); }

  function renderLeaderboard() {
    const found = locateQuestion(state.currentIndex);
    let currentRound = found?.roundIndex ?? 0;
    if (found?.questionIndex === 0 && state.currentIndex > 0 && locateQuestion(state.currentIndex - 1)?.roundIndex !== currentRound) currentRound -= 1;
    $('#leaderboardSub').textContent = state.finished ? 'Final standings for tonight.' : `After round ${currentRound + 1} · ${quizRounds[currentRound].title}`;
    const rows = sortedTeams().map((team, index) => `<div class="leader-row ${index === 0 ? 'first' : ''}"><span class="leader-rank">${String(index + 1).padStart(2, '0')}</span><i class="leader-stripe" style="background:${escapeHtml(team.color)}"></i><strong class="leader-name">${escapeHtml(team.name)}</strong><span class="leader-score">${team.score}<small>PTS</small></span></div>`).join('');
    $('#leaderboardList').innerHTML = rows;
    $('#continueQuizBtn').textContent = state.finished ? 'See final results →' : 'Continue →';
  }

  function renderResults() {
    const ranking = sortedTeams();
    const winner = ranking[0];
    $('#winnerName').textContent = winner?.name || 'The whole family';
    $('#winnerCaption').textContent = ranking.length > 1 && ranking[0].score === ranking[1].score ? 'A tie! Tonight, everyone takes the crown.' : 'Tonight\'s Christmas quiz champions.';
    $('#finalResultsList').innerHTML = ranking.map((team, index) => `<div class="leader-row ${index === 0 ? 'first' : ''}"><span class="leader-rank">${String(index + 1).padStart(2, '0')}</span><i class="leader-stripe" style="background:${escapeHtml(team.color)}"></i><strong class="leader-name">${escapeHtml(team.name)}</strong><span class="leader-score">${team.score}<small>PTS</small></span></div>`).join('');
  }

  function updateQrCodes() {
    clearTimeout(qrTimer);
    qrTimer = setTimeout(() => {
      const baseUrl = `${location.origin}${location.pathname}`;
      const currentRound = (locateQuestion(state.currentIndex)?.roundIndex || 0) + 1;
      const guestUrl = `${baseUrl}?guest=1&round=${currentRound}&teams=${encodeURIComponent(JSON.stringify(state.teams.map(team => team.name)))}`;
      $$('.qr-image').forEach(image => {
        image.style.display = 'none';
        image.onload = () => { image.style.display = 'block'; image.nextElementSibling.style.display = 'none'; };
        image.onerror = () => { image.style.display = 'none'; image.nextElementSibling.style.display = 'grid'; };
        image.src = `https://api.qrserver.com/v1/create-qr-code/?size=180x180&margin=4&data=${encodeURIComponent(guestUrl)}`;
      });
    }, 250);
  }

  function showModal(content) {
    $('#modal').innerHTML = content;
    $('#modalBackdrop').classList.remove('hidden');
    const first = $('button, input, select', $('#modal'));
    first?.focus();
  }

  function closeModal() { $('#modalBackdrop').classList.add('hidden'); }

  function openScoreModal() {
    const choices = state.teams.map((team, index) => `<option value="${index}">${escapeHtml(team.name)} (${team.score} pts)</option>`).join('');
    showModal(`<h2 id="modalTitle">Adjust the scores</h2><p>A correct answer is one point. Add a bonus, correct a tally, or award up to five points for the final wager.</p><div class="adjust-row"><label for="scoreTeam">Team</label><select id="scoreTeam">${choices}</select></div><div class="adjust-row"><label for="scoreChange">Points to add or remove</label><input id="scoreChange" type="number" step="1" value="1" min="-50" max="50"></div><div class="adjust-row"><label for="scoreReason">Optional note</label><input id="scoreReason" maxlength="60" placeholder="Correct answer / bonus"></div><div class="modal-actions"><button class="button button-quiet" data-modal-close>Cancel</button><button class="button button-gold" id="applyScoreBtn">Update score</button></div>`);
  }

  function confirmReset() {
    showModal(`<h2 id="modalTitle">Reset quiz night?</h2><p>This clears all team scores and quiz progress. Your teams will stay set up. You can also choose whether to remove the family photos stored on this device.</p><label class="reset-photo-choice"><input id="deletePhotosChoice" type="checkbox"> Delete all uploaded family photos too</label><div class="modal-actions"><button class="button button-quiet" data-modal-close>Keep playing</button><button class="button button-gold" id="confirmResetBtn">Reset scores</button></div>`);
  }

  function confirmFinishEarly() {
    showModal(`<h2 id="modalTitle">Finish the quiz?</h2><p>Show the final standings now? Unplayed questions will not be included.</p><div class="modal-actions"><button class="button button-quiet" data-modal-close>Keep playing</button><button class="button button-gold" id="confirmFinishBtn">Show results</button></div>`);
  }

  async function showPhotoPreview(index) {
    const photos = await getPhotos();
    const round = quizRounds.find(item => item.familyPhotoRound);
    const meta = loadPhotoMeta();
    previewPhotoIndex = Math.max(0, Math.min(10, index));
    const bundled = round.questions[previewPhotoIndex];
    const override = photos[previewPhotoIndex];
    let url;
    if (override) {
      url = URL.createObjectURL(override.blob);
      objectUrls.push(url);
    } else {
      url = bundled.image;
    }
    const questionText = meta[previewPhotoIndex]?.question || bundled.question;
    const answerText = meta[previewPhotoIndex]?.answer || bundled.answer || 'Set the answer in Photo Manager';
    showModal(`<h2 id="modalTitle">Photo round preview</h2><p>Photo ${previewPhotoIndex + 1} of 11. Answers stay hidden during play until the host reveals them.</p><img class="modal-preview" src="${url}" alt="Family photo ${previewPhotoIndex + 1}"><p class="modal-preview-question">${escapeHtml(questionText)}</p><p class="modal-preview-answer">Answer: ${escapeHtml(answerText)}</p><div class="modal-actions"><button class="button button-quiet" id="photoPreviewPrev" ${previewPhotoIndex === 0 ? 'disabled' : ''}>← Previous</button><button class="button button-outline" id="photoPreviewNext" ${previewPhotoIndex === 10 ? 'disabled' : ''}>Next photo →</button><button class="button button-gold" data-modal-close>Done</button></div>`);
  }

  async function resetQuiz() {
    const deletePhotos = $('#deletePhotosChoice')?.checked;
    state.currentIndex = 0; state.roundScores = quizRounds.map(() => []); state.started = false; state.paused = false; state.finished = false; state.revealed = false; state.roundAnswersRevealed = false;
    state.teams.forEach(team => { team.score = 0; });
    saveState(); closeModal();
    if (deletePhotos) {
      try { await photoRequest('readwrite', store => store.clear()); storedPhotos = []; }
      catch (error) { notify(error.message || 'Could not remove the saved photos.'); }
    }
    changeView('homeView');
    notify(deletePhotos ? 'Quiz reset. Scores and photos cleared.' : 'Quiz reset. Your family photos are still saved.');
  }

  function moveToNextQuestion() {
    if (state.paused) { notify('Resume the quiz before moving on.'); return; }
    const current = locateQuestion(state.currentIndex);
    if (!current) return;
    const perQuestionReveal = isPerQuestionRevealRound(current.round);
    if (perQuestionReveal && !state.revealed) { notify('Reveal the answer before moving on.'); return; }
    if (state.currentIndex >= allQuestionsCount() - 1) {
      state.finished = true; state.started = false; state.paused = false; saveState(); changeView('resultsView'); return;
    }
    if (current.questionIndex === current.round.questions.length - 1) {
      if (!perQuestionReveal && !state.revealed) { openRoundAnswerSheet(); return; }
      changeView('leaderboardView');
      return;
    }
    state.currentIndex += 1; state.revealed = false; state.roundAnswersRevealed = false; state.paused = false; saveState(); changeView('quizView');
  }

  function skipQuestion() {
    if (state.paused) { notify('Resume the quiz before skipping.'); return; }
    const current = locateQuestion(state.currentIndex);
    if (state.currentIndex >= allQuestionsCount() - 1) {
      state.finished = true; state.started = false; state.paused = false; saveState(); changeView('resultsView'); return;
    }
    if (current.questionIndex === current.round.questions.length - 1 && !isPerQuestionRevealRound(current.round)) {
      openRoundAnswerSheet();
      return;
    }
    state.currentIndex += 1;
    state.revealed = false;
    state.roundAnswersRevealed = false;
    saveState();
    if (current.questionIndex === current.round.questions.length - 1) changeView('leaderboardView');
    else renderQuestion();
  }

  function startNextRound() {
    if (state.currentIndex >= allQuestionsCount() - 1) { state.finished = true; state.started = false; saveState(); changeView('resultsView'); return; }
    state.currentIndex += 1; state.revealed = false; state.paused = false; saveState(); changeView('quizView');
  }

  function skipRound() {
    if (state.paused) { notify('Resume the quiz before skipping a round.'); return; }
    const current = locateQuestion(state.currentIndex);
    if (!current) return;
    if (current.roundIndex === quizRounds.length - 1) {
      state.finished = true;
      state.started = false;
      state.paused = false;
      saveState();
      changeView('resultsView');
      return;
    }
    const nextRoundStart = current.roundStart + current.round.questions.length;
    state.currentIndex = nextRoundStart;
    state.revealed = false;
    state.roundAnswersRevealed = false;
    state.paused = false;
    saveState();
    changeView('quizView');
  }

  async function addPhotoFiles(files, replaceIndex = null) {
    const accepted = [...files].filter(file => ['image/jpeg', 'image/png', 'image/webp'].includes(file.type));
    if (!accepted.length) { notify('Choose JPG, PNG or WebP images.'); return; }
    const existing = await getPhotos();
    const additions = replaceIndex === null ? accepted.slice(0, Math.max(0, 11 - existing.length)) : accepted.slice(0, 1);
    if (replaceIndex === null && additions.length < accepted.length) notify('The photo round uses 11 questions.');
    try {
      for (let i = 0; i < additions.length; i += 1) {
        const file = additions[i];
        if (file.size > 12 * 1024 * 1024) { notify(`${file.name} is too large. Please use an image under 12 MB.`); continue; }
        if (replaceIndex !== null) {
          const oldPhoto = existing[replaceIndex];
          if (oldPhoto) await photoRequest('readwrite', store => store.delete(oldPhoto.id));
        }
        const order = existing.length + i;
        const photo = { id: crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`, order, name: file.name, type: file.type, blob: file, question: '', answer: '', clue: '' };
        await photoRequest('readwrite', store => store.put(photo));
      }
      await normalizePhotoOrder(); await renderPhotos();
    } catch (error) {
      console.error(error);
      notify('Photo could not be saved. Try a smaller image or free up browser storage.');
    }
  }

  async function normalizePhotoOrder() {
    const photos = await getPhotos();
    await Promise.all(photos.map((photo, index) => photoRequest('readwrite', store => store.put({ ...photo, order: index }))));
    await getPhotos();
  }

  async function savePhotoField(id, field, value) {
    const photo = storedPhotos.find(item => item.id === id);
    if (!photo) return;
    try { await photoRequest('readwrite', store => store.put({ ...photo, [field]: value })); await getPhotos(); }
    catch (error) { notify('Could not save that photo detail.'); console.error(error); }
  }

  async function reorderPhoto(id, direction) {
    const photos = await getPhotos();
    const index = photos.findIndex(photo => photo.id === id);
    const other = index + direction;
    if (other < 0 || other >= photos.length) return;
    [photos[index].order, photos[other].order] = [photos[other].order, photos[index].order];
    await Promise.all([photos[index], photos[other]].map(photo => photoRequest('readwrite', store => store.put(photo))));
    await renderPhotos();
  }

  async function removePhoto(id) {
    if (!window.confirm('Remove this photo and its question from this device?')) return;
    try { await photoRequest('readwrite', store => store.delete(id)); await normalizePhotoOrder(); await renderPhotos(); }
    catch (error) { notify('Could not remove that photo.'); }
  }

  function loadPhotoMeta() {
    try { return JSON.parse(localStorage.getItem(PHOTO_META_KEY) || '{}'); }
    catch (error) { console.warn('Could not read photo round metadata.', error); return {}; }
  }

  function savePhotoMeta(index, field, value) {
    const meta = loadPhotoMeta();
    meta[index] = meta[index] || {};
    meta[index][field] = value;
    try { localStorage.setItem(PHOTO_META_KEY, JSON.stringify(meta)); }
    catch (error) { notify('Could not save photo round details.'); console.error(error); }
  }

  function isPerQuestionRevealRound(round) {
    return Boolean(round?.familyPhotoRound || round?.title === 'Picture Round' || round?.title === 'Flag Round');
  }

  function openRoundAnswerSheet() {
    const found = locateQuestion(state.currentIndex);
    if (!found) return;
    const { round } = found;
    const items = round.questions.map((item, index) => {
      const answer = escapeHtml(item.answer || 'Answer supplied by the host');
      const explanation = item.explanation ? `<p>${escapeHtml(item.explanation)}</p>` : '';
      return `<article class="answer-sheet-item"><span>${String(index + 1).padStart(2, '0')}</span><div><b>${escapeHtml(item.question)}</b><strong>${answer}</strong>${explanation}</div></article>`;
    }).join('');
    state.revealed = true;
    state.roundAnswersRevealed = true;
    saveState();
    renderQuestion();
    showModal(`<h2 id="modalTitle">${escapeHtml(round.title)} · Answers</h2><p>Read through the answers together, then enter each team's round score.</p><div class="answer-sheet-list">${items}</div><div class="modal-actions"><button class="button button-quiet" data-modal-close>Close answer sheet</button><button class="button button-gold" id="answerSheetScoresBtn">Enter team scores →</button></div>`);
  }

  function openRoundScoreModal(roundIndex) {
    const round = quizRounds[roundIndex];
    if (!round) return;
    const saved = Array.isArray(state.roundScores[roundIndex]) ? state.roundScores[roundIndex] : [];
    const rows = state.teams.map((team, teamIndex) => `
      <div class="adjust-row">
        <label for="roundScore${teamIndex}">${escapeHtml(team.name)}</label>
        <input id="roundScore${teamIndex}" class="round-score-input" type="number" step="1" min="0" max="100" value="${Number(saved[teamIndex]) || 0}">
      </div>`).join('');
    showModal(`<h2 id="modalTitle">${escapeHtml(round.title)} · Team scores</h2><p>Enter the score for each team in this round.</p>${rows}<div class="modal-actions"><button class="button button-quiet" data-modal-close>Cancel</button><button class="button button-gold" id="saveRoundScoresBtn">Save team scores</button></div>`);
  }

  function saveRoundScores(roundIndex) {
    const round = quizRounds[roundIndex];
    if (!round) return;
    const previous = Array.isArray(state.roundScores[roundIndex]) ? state.roundScores[roundIndex] : [];
    const next = [];
    state.teams.forEach((team, teamIndex) => {
      const input = $(`#roundScore${teamIndex}`);
      const value = Number(input?.value);
      const entered = Number.isFinite(value) ? Math.min(100, Math.max(0, value)) : 0;
      next[teamIndex] = entered;
      team.score = Math.max(0, team.score - (Number(previous[teamIndex]) || 0) + entered);
    });
    state.roundScores[roundIndex] = next;
    saveState();
    renderLiveScores();
    closeModal();
    changeView('leaderboardView');
    notify('Team scores saved for this round.');
  }

  document.addEventListener('click', async event => {
    const action = event.target.closest('[data-action]')?.dataset.action;
    if (action) {
      if (action === 'home') changeView('homeView');
      if (action === 'teams') changeView('teamsView');
      if (action === 'photos') changeView('photosView');
      if (action === 'how') changeView('howView');
      if (action === 'start') {
        if (state.started && !state.finished) changeView('quizView');
        else changeView('lobbyView');
      }
      if (action === 'lobby') changeView('lobbyView');
      if (action === 'begin') {
        if (state.finished) {
          state.currentIndex = 0;
          state.roundScores = quizRounds.map(() => []);
          state.teams.forEach(team => { team.score = 0; });
        }
        state.started = true; state.finished = false; state.paused = false; state.revealed = false; state.roundAnswersRevealed = false;
        saveState(); changeView('quizView');
      }
    }
    if (event.target.closest('#addTeamBtn')) {
      if (state.teams.length < 6) { const i = state.teams.length; state.teams.push({ name: suggestedNames[i] || `Team ${i + 1}`, color: teamColors[i], score: 0 }); saveState(); renderTeamEditor(); }
    }
    const removeTeam = event.target.closest('[data-remove]');
    if (removeTeam && state.teams.length > 2) { state.teams.splice(Number(removeTeam.dataset.remove), 1); saveState(); renderTeamEditor(); }
    if (event.target.closest('#fullscreenBtn')) {
      if (!document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => notify('Full-screen mode is not available in this browser.'));
      else document.exitFullscreen?.();
      document.body.classList.toggle('presentation');
    }
    if (event.target.closest('#pauseBtn')) { state.paused = !state.paused; saveState(); renderQuestion(); notify(state.paused ? 'Quiz paused.' : 'Quiz resumed.'); }
    if (event.target.closest('#prevQuestionBtn') && state.currentIndex > 0 && !state.paused) { state.currentIndex -= 1; state.revealed = false; state.roundAnswersRevealed = false; saveState(); renderQuestion(); }
    if (event.target.closest('#nextQuestionBtn')) moveToNextQuestion();
    if (event.target.closest('#skipQuestionBtn')) skipQuestion();
    if (event.target.closest('#finishEarlyBtn')) confirmFinishEarly();
    if (event.target.closest('#confirmFinishBtn')) { state.finished = true; state.started = false; state.paused = false; saveState(); closeModal(); changeView('resultsView'); }
    if (event.target.closest('#revealBtn') && !state.paused) {
      const found = locateQuestion(state.currentIndex);
      if (found && !isPerQuestionRevealRound(found.round)) openRoundAnswerSheet();
      else { state.revealed = true; saveState(); renderQuestion(); }
    }
    if (event.target.closest('#leaderboardBtn') || event.target.closest('#showScoresBtn')) { lastQuizView = 'quizView'; changeView('leaderboardView'); }
    if (event.target.closest('#backToQuizBtn')) changeView(lastQuizView);
    if (event.target.closest('#continueQuizBtn')) {
      if (state.finished) changeView('resultsView');
      else {
        const found = locateQuestion(state.currentIndex);
        if (found && found.questionIndex === found.round.questions.length - 1 && state.revealed) startNextRound();
        else changeView('quizView');
      }
    }
    if (event.target.closest('#nextRoundBtn')) startNextRound();
    if (event.target.closest('#adjustScoreBtn')) openScoreModal();
    if (event.target.closest('#applyScoreBtn')) {
      const index = Number($('#scoreTeam').value);
      const change = Number($('#scoreChange').value);
      if (Number.isFinite(change)) { state.teams[index].score = Math.max(0, state.teams[index].score + change); saveState(); renderQuestion(); closeModal(); notify(`${state.teams[index].name}: ${change > 0 ? '+' : ''}${change} points`); }
    }
    if (event.target.closest('#resetQuizBtn') || event.target.closest('#resetLink')) confirmReset();
    if (event.target.closest('#confirmResetBtn')) await resetQuiz();
    if (event.target.closest('[data-modal-close]') || event.target === $('#modalBackdrop')) closeModal();
    if (event.target.closest('#previewPhotosBtn')) {
      await showPhotoPreview(0);
    }
    if (event.target.closest('#photoPreviewPrev')) await showPhotoPreview(previewPhotoIndex - 1);
    if (event.target.closest('#photoPreviewNext')) await showPhotoPreview(previewPhotoIndex + 1);
    const moveButton = event.target.closest('[data-photo-move]');
    if (moveButton) await reorderPhoto(moveButton.dataset.id, moveButton.dataset.photoMove === 'up' ? -1 : 1);
    const removePhotoButton = event.target.closest('[data-photo-remove]');
    if (removePhotoButton) await removePhoto(removePhotoButton.dataset.photoRemove);
    const saveRoundScoresButton = event.target.closest('#saveRoundScoresBtn');
    if (saveRoundScoresButton) {
      const roundIndex = locateQuestion(state.currentIndex)?.roundIndex;
      if (roundIndex !== undefined) saveRoundScores(roundIndex);
    }
    if (event.target.closest('#enterRoundScoresBtn') || event.target.closest('#answerSheetScoresBtn')) {
      const found = locateQuestion(state.currentIndex);
      if (found) openRoundScoreModal(found.roundIndex);
    }
  });

  document.addEventListener('input', event => {
    const teamRow = event.target.closest('.team-row');
    if (teamRow) {
      const index = Number(teamRow.dataset.team);
      if (event.target.classList.contains('team-name-input')) state.teams[index].name = event.target.value.trim() || `Team ${index + 1}`;
      if (event.target.type === 'color') { state.teams[index].color = event.target.value; event.target.style.background = event.target.value; }
      saveState();
      updateQrCodes();
    }
    if (event.target.matches('[data-photo-field]')) {
      const input = event.target;
      clearTimeout(input._saveTimer);
      input._saveTimer = setTimeout(() => {
        if (input.dataset.photoIndex !== undefined) {
          savePhotoMeta(Number(input.dataset.photoIndex), input.dataset.photoField, input.value);
        } else {
          savePhotoField(input.dataset.id, input.dataset.photoField, input.value);
        }
      }, 350);
    }
  });
  document.addEventListener('change', event => {
    if (event.target.id === 'photoInput') { addPhotoFiles(event.target.files); event.target.value = ''; }
    const replaceIndex = event.target.dataset.photoReplace;
    if (replaceIndex !== undefined) addPhotoFiles(event.target.files, Number(replaceIndex));
    if (event.target.matches('[data-photo-field]')) {
      clearTimeout(event.target._saveTimer);
      savePhotoField(event.target.dataset.id, event.target.dataset.photoField, event.target.value);
    }
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !$('#modalBackdrop').classList.contains('hidden')) closeModal();
    if ($('#quizView').classList.contains('active') && event.key === 'ArrowRight' && !state.paused) moveToNextQuestion();
    if ($('#quizView').classList.contains('active') && event.key.toLowerCase() === 'r' && !state.paused && !state.revealed) {
      const found = locateQuestion(state.currentIndex);
      if (found && !isPerQuestionRevealRound(found.round) && found.questionIndex === found.round.questions.length - 1) openRoundAnswerSheet();
      else { state.revealed = true; renderQuestion(); }
    }
  });

  if (new URLSearchParams(location.search).has('guest')) {
    changeView('guestView');
  } else {
    renderTeamEditor();
    updateQrCodes();
    if (state.finished) changeView('resultsView');
    else if (state.started) changeView('quizView');
    else changeView('homeView');
  }
  window.addEventListener('beforeunload', () => objectUrls.forEach(url => URL.revokeObjectURL(url)));
})();
