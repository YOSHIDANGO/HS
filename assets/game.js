const cfg = window.GAME_CONFIG;
const fixedEvents = window.EVENT_DATA;
const randomPool = window.RANDOM_EVENT_POOL || [];

const canvas = document.getElementById('sceneCanvas');
const ctx = canvas.getContext('2d');
const bgImg = new Image();
bgImg.src = 'assets/background_room.png';
const sheetImg = new Image();
sheetImg.src = 'assets/sprites/pet_sprite_sheet.png';
const jumpApproachSheet = new Image();
jumpApproachSheet.src = 'assets/jumpscare/approach_sheet.png';
const jumpGameOverClose = new Image();
jumpGameOverClose.src = 'assets/jumpscare/closeup_gameover.png';
const jumpEndingClose = new Image();
jumpEndingClose.src = 'assets/jumpscare/closeup_ending.png';

const dayLabel = document.getElementById('dayLabel');
const timeLabel = document.getElementById('timeLabel');
const truthCount = document.getElementById('truthCount');
const eventCount = document.getElementById('eventCount');

const NORMAL_SLOTS = ['18:20', '19:10', '20:30', '22:00', '23:40', '01:10', '02:40'];
const DAILY_TOTALS = [5,5,5,5,5,6,5,5,5,5,5,6,5,1];
const awarenessFill = document.getElementById('awarenessFill');
const awareStage = document.getElementById('awareStage');
const introText = document.getElementById('introText');
const storyText = document.getElementById('storyText');
const nextBtn = document.getElementById('nextBtn');
const bottomUi = document.getElementById('bottomUi');
const endingPanel = document.getElementById('endingPanel');
const endingTitle = document.getElementById('endingTitle');
const endingBody = document.getElementById('endingBody');
const endingRestart = document.getElementById('endingRestart');
const endingToTitle = document.getElementById('endingToTitle');
const endingImage = document.getElementById('endingImage');
const titleScreen = document.getElementById('titleScreen');
const titleStartBtn = document.getElementById('titleStartBtn');
const titleCollectionBtn = document.getElementById('titleCollectionBtn');
const collectionOverlay = document.getElementById('collectionOverlay');
const collectionCloseBtn = document.getElementById('collectionCloseBtn');
const endingGalleryList = document.getElementById('endingGalleryList');
const jumpScareOverlay = document.getElementById('jumpScareOverlay');
const jumpScareCanvas = document.getElementById('jumpScareCanvas');
const jumpScareCtx = jumpScareCanvas.getContext('2d');
const jumpScareCloseup = document.getElementById('jumpScareCloseup');
const jumpScareFullscreenLayer = document.getElementById('jumpScareFullscreenLayer');
const jumpScareFullscreenCloseup = document.getElementById('jumpScareFullscreenCloseup');
const jumpAudio = document.getElementById('jumpAudio');
const dayTransition = document.getElementById('dayTransition');

const actionButtons = {
    survey: document.getElementById('surveyBtn'),
    focus: document.getElementById('focusBtn'),
    listen: document.getElementById('listenBtn'),
    observe: document.getElementById('observeBtn')
};
const actionLabel = {
    survey: '周視',
    focus: '注視',
    listen: '耳澄',
    observe: '動観'
};

const poseMap = {
    walk: 'walk',
    idle: 'idle',
    sit: 'sit',
    sit_idle: 'sit',
    sleep: 'sleep',
    eat: 'eat',
    phone: 'phone',
    shower: 'shower',
    toilet: 'toilet',
    happy: 'happy',
    sad: 'sad',
    angry: 'angry',
    surprised: 'surprised',
    yawn: 'yawn',
    stretch: 'stretch',
    scratch: 'scratch',
    troubled: 'troubled',
    tired: 'tired',
    relaxed: 'relaxed',
    relax: 'relaxed'
};

const slotToX = {
    bed: cfg.xPositions.bed,
    sofa: cfg.xPositions.sofa,
    shower: cfg.xPositions.shower,
    toilet: cfg.xPositions.toilet ?? cfg.xPositions.shower,
    door: cfg.xPositions.door,
    center: cfg.xPositions.center,
    floor: cfg.xPositions.center
};

const state = {
    index: 0,
    day: 1,
    truthScore: 0,
    awareScore: 0,
    ended: false,
    selectedAction: null,
    memo: [],
    animName: 'idle',
    animTimer: 0,
    animIndex: 0,
    lastTs: 0,
    jump: null,
    currentX: cfg.xPositions.door,
    move: null,
    showingDayCard: false,
    hideActor: false,
    introStarted: false,
    inEndingReplay: false
};



const ENDING_STORAGE_KEY = 'observerSeenEndings';
const DEBUG_UNLOCK_ALL_ENDINGS = false;
const ENDING_DEFS = {
    report: {
        title: 'END : 通報',
        image: 'assets/endings/ending_report.png',
        body: `彼女と、目が合う。

逃げ場はない。

部屋の奥でスマートフォンが光り、
短い声が夜に落ちる。

「今、隣の部屋で」

それからは早かった。

玄関の前で足音が止まり、
ノックが鳴る。

ドアを開けた瞬間、
あなたは現行犯で連れて行かれる。

数日後、
ニュースサイトにあなたの名前が載る。

実名。顔写真。勤め先。

壁の向こうを覗いた夜よりも、
その後の人生の方が、ずっと長い。`
    },
    air: {
        title: 'END : 空気',
        image: 'assets/endings/ending_air.png',
        body: `十四日間、
あなたは壁の向こうを見ていた。

彼女の生活。
夜。
ニュース。
そして真相。

すべて知っている。

それでも、
彼女は一度もこちらを見なかった。

気づかなかったわけではない。

最初から、
誰もいなかったからだ。

この部屋には、
もう誰も住んでいない。

あなたはただ、
そこに残っているだけだ。`
    },
    complice: {
        title: 'END : 共犯',
        image: 'assets/endings/ending_complice.png',
        body: `「見てたでしょ」

彼女は驚かない。

最初から、
気づいていたからだ。

だから見せた。

地図も。
手袋も。
血も。

目撃者は、
共犯にするのが一番簡単だから。

最初は脅された。

でも、
すぐに断れなくなる。

袋を運び、
床を洗い、
痕跡を消す。

そして気づく。

彼女の夜は、
とても面白い。`
    },
    killed: {
        title: 'END : 殺害',
        image: 'assets/endings/ending_killed.png',
        body: `もう、
ここにはいられない。

玄関へ向かう。

手が震えて、
鍵がうまく回らない。

やっと開く。

ドアを押して、
廊下へ出る。

顔を上げると
彼女が立っていた。

その夜、
あなたは殺された。`
    },
    miss: {
        title: 'END : 見逃し',
        image: 'assets/endings/ending_miss.png',
        body: `隣の部屋の彼女は、
よく夜に出かけていた。

夜遊びが好きなんだろう。

ときどき
重そうな袋を持って帰ってくる。

若い子の間で
流行ってる趣味なのかもしれない。

深く考えることはなかった。

しばらくして、
隣の部屋は空いた。

今でもときどき思う。

隣に住んでいたのは、
どんな人だったんだろう。`
    },
    coward: {
        title: 'END : ヘタレ',
        image: 'assets/endings/ending_coward.png',
        body: `気になることは、
いくつかあった。

夜の外出。
重そうな袋。
床をこする音。

ある夜、
急に怖くなった。

穴を塞ぐ。

それから
覗くのをやめた。

隣の部屋で
何が起きていたのか、
もう確かめることはない。

テレビでは、
今日も物騒なニュースが流れている。`
    }
};

function getSeenEndingIds() {
    try {
        const raw = localStorage.getItem(ENDING_STORAGE_KEY);
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
        return [];
    }
}

function markEndingSeen(endingId) {
    const seenIds = new Set(getSeenEndingIds());
    seenIds.add(endingId);
    localStorage.setItem(ENDING_STORAGE_KEY, JSON.stringify([...seenIds]));
}

function renderEndingGallery() {
    const seenIds = new Set(getSeenEndingIds());
    endingGalleryList.innerHTML = '';
    Object.entries(ENDING_DEFS).forEach(([endingId, endingDef]) => {
        const unlocked = DEBUG_UNLOCK_ALL_ENDINGS || seenIds.has(endingId);
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'mainBtn galleryEndingBtn';
        button.textContent = unlocked ? endingDef.title : '？？？';
        if (!unlocked) {
            button.disabled = true;
        } else {
            button.addEventListener('click', () => {
                hideCollectionOverlay();
                showEndingById(endingId, true);
            });
        }
        endingGalleryList.appendChild(button);
    });
}

function showCollectionOverlay() {
    renderEndingGallery();
    collectionOverlay.classList.remove('hidden');
}

function hideCollectionOverlay() {
    collectionOverlay.classList.add('hidden');
}

function showTitleScreen() {
    hideCollectionOverlay();
    titleScreen.classList.remove('hidden');
}

function hideTitleScreen() {
    hideCollectionOverlay();
    titleScreen.classList.add('hidden');
}

function showEndingById(endingId, isReplay = false) {
    const endingDef = ENDING_DEFS[endingId];
    if (!endingDef) return;
    state.ended = true;
    state.inEndingReplay = isReplay;
    if (isReplay) {
        hideTitleScreen();
    } else {
        markEndingSeen(endingId);
    }
    endingTitle.textContent = endingDef.title;
    endingImage.src = endingDef.image;
    endingBody.textContent = endingDef.body;
    endingPanel.classList.remove('hidden');
}

function normalizeEventData(list) {
    const keys = ['survey', 'focus', 'listen', 'observe'];
    let dangerCursor = 0;
    return list.map((evt) => {
        const cloned = JSON.parse(JSON.stringify(evt));
        const hasAware = keys.some((key) => cloned.actions[key] && cloned.actions[key].aware > 0);
        if (!hasAware) {
            const dangerKey = keys[dangerCursor % keys.length];
            dangerCursor += 1;
            keys.forEach((key) => {
                if (cloned.actions[key]) cloned.actions[key].aware = 0;
            });
            if (cloned.actions[dangerKey]) cloned.actions[dangerKey].aware = 1;
        }

        if (cloned.intro.includes('ベッドに腰を下ろ') || cloned.intro.includes('ベッドの端に腰を下ろ') || cloned.intro.includes('ベッドの端に腰掛')) {
            cloned.pose = 'sit';
            cloned.slot = 'bed';
        }
        if (cloned.intro.includes('部屋の明かりが落ち')) {
            cloned.pose = 'sleep';
            cloned.slot = 'bed';
        }
        return cloned;
    });
}

const normalizedEvents = normalizeEventData(buildSchedule(fixedEvents, randomPool));

function targetXForEvent(evt) {
    return slotToX[evt.slot] ?? cfg.xPositions.center;
}

function shouldFlip(anim, evt) {
    if (evt && typeof evt.flipX === 'boolean') return evt.flipX;
    if (anim === 'walk') {
        if (state.move) {
            return state.move.toX < state.move.fromX;
        }
        if (evt && evt.patrolRange) {
            const speed = evt.patrolSpeed || 1;
            return Math.cos(performance.now() / 900 * speed) < 0;
        }
        if (evt && evt.slot === 'door') return true;
        return false;
    }
    if (evt && evt.slot === 'door') return true;
    if (anim === 'sleep') return true;
    return false;
}


function currentEvent() {
    return resolvedEventAt(state.index);
}

function getImportant12ObserveText(event) {
    if (!event || event.id !== 'important_12_wall') return null;
    const stage = awareStageOf(state.awareScore);
    if (stage >= 5) {
        return '彼女はゆっくり立ち上がる。\n\nそして――\n\nまっすぐ\n壁の方を見た。\n\nしばらく\nそのまま動かない。';
    }
    if (stage >= 2) {
        return '彼女は部屋を見回す。\n\nそして一瞬だけ\n壁の方を見る。\n\n何か気になったようだった。';
    }
    return '彼女は立ち上がり\nベッドに横になった。\n\nすぐに目を閉じる。';
}


function important12Variant(baseEvent) {
    const evt = clone(baseEvent);
    const stage = awareStageOf(state.awareScore);
    if (stage <= 2) {
        evt.intro = '夜。\n\n部屋は静かだ。\n\n彼女はベッドの端に座っている。\n\nしばらく何もせず床を見ていたが、やがてゆっくり顔を上げる。';
        evt.actions.survey.text = '部屋の中はいつもと変わらない。机とベッド、制服のままの彼女。特に変わった様子はない。';
        evt.actions.focus.text = '覗き穴越しに彼女の目をよく見る。視線は部屋の中をゆっくり滑るだけで、こちらに定まることはない。';
        evt.actions.listen.text = '部屋は静かだ。小さな衣擦れの音と、息を吐く気配だけがかすかに聞こえる。';
        evt.actions.observe.text = '彼女はゆっくり立ち上がる。壁の方へ一度だけ目を向けたあと、何事もなかったみたいにベッドへ横になった。';
    } else if (stage <= 4) {
        evt.intro = '夜。\n\n部屋は静かだ。\n\n彼女はベッドの端に座っている。\n\nしばらく床を見ていたが、やがて顔を上げ、部屋の中をゆっくり見回した。';
        evt.actions.survey.text = '机とベッド、見慣れた部屋。その視線は一周するだけなのに、どこか探るみたいな間が混じっている。';
        evt.actions.focus.text = '覗き穴越しに彼女の目をよく見る。ぼんやりしているようで、一瞬だけ壁のあたりで止まった気がした。';
        evt.actions.listen.text = '部屋は静かだ。衣擦れの音に混じって、彼女が短く息を止めたような気配があった。';
        evt.actions.observe.text = '彼女は立ち上がる。壁の方を一瞬だけ見ると、少し首を傾げた。しかしすぐに視線を外し、何もなかったように体の向きを戻した。';
    } else {
        evt.intro = '夜。\n\n部屋は静かだ。\n\n彼女はベッドの端に座っている。\n\nしばらく床を見ていたが、やがて顔を上げる。視線は迷わず、こちらの壁へ向いた。';
        evt.actions.survey.text = '部屋の中は静まり返っている。机もベッドも見慣れたままなのに、その夜だけは壁の位置だけが妙に強く浮いて見えた。';
        evt.actions.focus.text = '覗き穴越しに彼女の目をよく見る。目線はまっすぐ壁へ向いている。ぼんやりではない。位置を分かっている目だった。';
        evt.actions.listen.text = '部屋は静かだ。衣擦れのあと、彼女が小さく息を吸う音がする。何か言いかけたような間だけが残った。';
        evt.actions.observe.text = '彼女はゆっくり立ち上がる。そして、まっすぐ壁の前まで歩いてくる。のぞき返すように、しばらくその場所を見つめていた。';
    }
    return evt;
}


const airEndingEvent = {
    id: 'air_ending_normal',
    day: 14,
    time: '23:50',
    category: 'normal',
    pose: 'sit_idle',
    slot: 'sofa',
    intro: '夜は静かなまま更けていく。彼女はソファに座り、いつもと変わらない顔でテレビの音をぼんやり聞いていた。',
    actions: {
        survey: { text: '結局、最後まで夜は夜のままだった。向こうの生活にこちらの影は落ちていない。', truth: 0, aware: 0, memo: '最後まで気づかれなかった' },
        focus: { text: '指先はリモコンの上にあるのに、何も変えない。何も起こらないことだけが、静かに積もっていく。', truth: 0, aware: 0, memo: '変わらない夜だった' },
        listen: { text: 'テレビの音と、ときどき漏れる小さな吐息。それだけで十四日目が終わっていく。', truth: 0, aware: 0, memo: '生活音だけが残った' },
        observe: { text: '彼女は一度もこちらを見ない。見ないまま、夜の輪郭だけがゆっくり薄くなっていく。', truth: 0, aware: 0, memo: '最後までただの観察者だった' }
    }
};

function timeToMinutes(t) {
    const [h, m] = t.split(':').map(Number);
    return h * 60 + m;
}

function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
}

function buildSchedule(fixed, pool) {
    const importantByDay = new Map();
    fixed.forEach((evt) => {
        if (!importantByDay.has(evt.day)) importantByDay.set(evt.day, []);
        importantByDay.get(evt.day).push(clone(evt));
    });
    for (const list of importantByDay.values()) {
        list.sort((a, b) => timeToMinutes(a.time) - timeToMinutes(b.time));
    }

    const orderedPool = pool.map(clone);
    let cursor = 0;
    const out = [];
    for (let day = 1; day <= cfg.maxDay; day += 1) {
        const fixedList = importantByDay.get(day) || [];
        const targetTotal = DAILY_TOTALS[day - 1] || 5;
        const normalCount = Math.max(0, targetTotal - fixedList.length);
        const normals = [];
        for (let i = 0; i < normalCount; i += 1) {
            if (cursor >= orderedPool.length) break;
            const src = clone(orderedPool[cursor]);
            cursor += 1;
            src.day = day;
            src.time = NORMAL_SLOTS[i];
            normals.push(src);
        }
        const combined = normals.concat(fixedList).sort((a, b) => timeToMinutes(a.time) - timeToMinutes(b.time));
        out.push(...combined);
    }
    return out;
}

function resolvedEventAt(index) {
    const evt = normalizedEvents[index] || null;
    if (!evt) return null;
    if (evt.id === 'important_12_wall') {
        if (state.awareScore === 0) {
            return airEndingEvent;
        }
        return important12Variant(evt);
    }
    return evt;
}

function truthRank(score) {
    if (score >= cfg.truthRank.S) return 'S';
    if (score >= cfg.truthRank.A) return 'A';
    if (score >= cfg.truthRank.B) return 'B';
    return 'C';
}

function awareStageOf(score) {
    if (score <= 0) return 0;
    if (score <= 4) return 1;
    if (score <= 8) return 2;
    if (score <= 12) return 3;
    if (score <= 16) return 4;
    if (score <= 19) return 5;
    return 6;
}

function setAnim(name) {
    if (state.animName !== name) {
        state.animName = name;
        state.animIndex = 0;
        state.animTimer = 0;
    }
}

function animDuration(name) {
    return cfg.frameDurationMs[name] || cfg.frameDurationMs.emote;
}

function updateAnim(dt) {
    const frames = cfg.animations[state.animName] || cfg.animations.idle;
    if (frames.length > 1) {
        state.animTimer += dt;
        if (state.animTimer >= animDuration(state.animName)) {
            state.animTimer = 0;
            state.animIndex = (state.animIndex + 1) % frames.length;
        }
    }
    if (state.move) {
        const now = performance.now();
        const progress = Math.min(1, Math.max(0, (now - state.move.start) / state.move.duration));
        state.currentX = state.move.fromX + (state.move.toX - state.move.fromX) * progress;
        if (progress >= 1) {
            state.currentX = state.move.toX;
            const endPose = state.move.endPose;
            const hideAfter = !!state.move.hideAfter;
            state.move = null;
            setAnim(endPose);
            if (hideAfter) state.hideActor = true;
        }
    }
}

function applyTheme(truthScore) {
    const root = document.documentElement;
    if (truthScore <= 5) {
        root.style.setProperty('--theme-bg', '#fff0f5');
        root.style.setProperty('--theme-panel', '#ffe4ef');
        root.style.setProperty('--theme-line', '#f6a8c7');
        root.style.setProperty('--theme-text', '#442231');
        root.style.setProperty('--theme-accent', '#d95d92');
        root.style.setProperty('--theme-story-bg', 'rgba(255,242,247,0.95)');
        root.style.setProperty('--theme-shadow', '0 6px 24px rgba(217,93,146,0.16)');
    } else if (truthScore <= 11) {
        root.style.setProperty('--theme-bg', '#f4eef2');
        root.style.setProperty('--theme-panel', '#ebe0e7');
        root.style.setProperty('--theme-line', '#b48fa3');
        root.style.setProperty('--theme-text', '#392633');
        root.style.setProperty('--theme-accent', '#9d496f');
        root.style.setProperty('--theme-story-bg', 'rgba(248,244,247,0.95)');
        root.style.setProperty('--theme-shadow', '0 6px 24px rgba(90,40,70,0.15)');
    } else if (truthScore <= 17) {
        root.style.setProperty('--theme-bg', '#151019');
        root.style.setProperty('--theme-panel', '#261c29');
        root.style.setProperty('--theme-line', '#8d5f77');
        root.style.setProperty('--theme-text', '#f1e6ec');
        root.style.setProperty('--theme-accent', '#de7ca1');
        root.style.setProperty('--theme-story-bg', 'rgba(34,24,36,0.98)');
        root.style.setProperty('--theme-shadow', '0 8px 28px rgba(0,0,0,0.38)');
    } else {
        root.style.setProperty('--theme-bg', '#080507');
        root.style.setProperty('--theme-panel', '#181015');
        root.style.setProperty('--theme-line', '#a55b73');
        root.style.setProperty('--theme-text', '#fff4f8');
        root.style.setProperty('--theme-accent', '#ff6f98');
        root.style.setProperty('--theme-story-bg', 'rgba(22,12,18,0.98)');
        root.style.setProperty('--theme-shadow', '0 10px 30px rgba(0,0,0,0.5)');
    }
}

function updateUi() {
    const evt = currentEvent();
    dayLabel.textContent = `${state.day}日目`;
    timeLabel.textContent = evt ? evt.time : '—';
    truthCount.textContent = String(state.truthScore);
    eventCount.textContent = `${Math.min(state.index + 1, normalizedEvents.length)} / ${normalizedEvents.length}`;
    const pct = Math.min(100, Math.round((state.awareScore / cfg.awareMax) * 100));
    awarenessFill.style.width = `${pct}%`;
    const stage = awareStageOf(state.awareScore);
    awareStage.textContent = `段階 ${stage} / 6`;
    awarenessFill.style.background = stage >= 5
        ? 'linear-gradient(90deg,#6f0f20,#c11e43)'
        : stage >= 3
            ? 'linear-gradient(90deg,#734012,#c26e1c)'
            : 'linear-gradient(90deg,#3b6fa5,#5797d5)';
    applyTheme(state.truthScore);
}

function addMemo(text) {
    return;
}

function syncBottomUi() {
    if (!bottomUi) return;
    const hasVisibleNext = !nextBtn.classList.contains('hidden');
    bottomUi.classList.toggle('hidden', !hasVisibleNext);
}

function setButtonsDisabled(disabled) {
    Object.values(actionButtons).forEach(btn => { btn.disabled = disabled; });
}

function loadEvent(skipDayCard = false) {
    const evt = currentEvent();
    if (!evt) {
        finishGame();
        return;
    }
    state.day = evt.day;
    state.selectedAction = null;
    state.hideActor = false;
    introText.textContent = evt.intro;
    storyText.textContent = 'どうする？';
    nextBtn.classList.add('hidden');
    syncBottomUi();
    setButtonsDisabled(false);

    const targetX = targetXForEvent(evt);
    const prevEvent = normalizedEvents[state.index - 1] || null;
    const dayChanged = !!prevEvent && prevEvent.day !== evt.day;

    if (dayChanged && !skipDayCard) {
        state.showingDayCard = true;
        dayTransition.textContent = `${evt.day}日目`;
        dayTransition.classList.remove('hidden');
        state.currentX = targetX;
        state.move = null;
        setAnim(poseMap[evt.pose] || 'idle');
        setButtonsDisabled(true);
        nextBtn.classList.add('hidden');
        syncBottomUi();
        setTimeout(() => {
            dayTransition.classList.add('hidden');
            state.showingDayCard = false;
            loadEvent(true);
        }, 1000);
        updateUi();
        return;
    }

    const isDoorEntry = evt.slot === 'door' && evt.pose === 'walk';
    if (evt.entryFromDoor) {
        state.currentX = cfg.xPositions.door;
    }
    if (isDoorEntry) {
        state.currentX = targetX;
        state.move = null;
        setAnim('idle');
    } else if (Math.abs(state.currentX - targetX) > 8) {
        state.move = {
            fromX: state.currentX,
            toX: targetX,
            start: performance.now() + (evt.moveDelay || 0),
            duration: evt.moveDuration || 480,
            endPose: poseMap[evt.pose] || 'idle'
        };
        setAnim('walk');
    } else {
        state.currentX = targetX;
        state.move = null;
        setAnim(poseMap[evt.pose] || 'idle');
    }
    updateUi();
}

function chooseAction(key) {
    if (state.ended || state.selectedAction || state.showingDayCard) return;
    const evt = currentEvent();
    const action = evt.actions[key];
    if (!action) return;
    state.selectedAction = key;
    state.truthScore += action.truth || 0;
    state.awareScore += action.aware || 0;
    storyText.textContent = action.text;
    addMemo(`Day ${evt.day} ${evt.time}［${actionLabel[key]}］ ${action.memo || action.text.slice(0, 32)}`);
    setButtonsDisabled(true);
    updateUi();
    if (state.awareScore >= cfg.awareMax) {
        setTimeout(() => endByExposure(), 400);
        return;
    }
    if (evt.id === 'important_04_outing_1') {
        nextBtn.classList.add('hidden');
        syncBottomUi();
        state.hideActor = false;
        state.move = {
            fromX: state.currentX,
            toX: cfg.xPositions.door,
            start: performance.now(),
            duration: 1400,
            endPose: 'idle',
            hideAfter: true
        };
        setAnim('walk');
        setTimeout(() => {
            if (!state.ended && currentEvent() && currentEvent().id === 'important_04_outing_1') {
                nextBtn.classList.remove('hidden');
                nextBtn.textContent = '次へ';
                syncBottomUi();
                updateUi();
            }
        }, 1450);
        updateUi();
        return;
    }
    nextBtn.classList.remove('hidden');
    syncBottomUi();
    if (evt.category === 'important') {
        nextBtn.textContent = '次へ';
    } else if (evt.category === 'strange') {
        nextBtn.textContent = '次へ';
    } else {
        nextBtn.textContent = '次へ';
    }
}

function nextEvent() {
    if (state.ended || state.showingDayCard) return;
    state.index += 1;
    if (state.index >= normalizedEvents.length) {
        finishGame();
        return;
    }
    loadEvent();
}

function endByExposure() {
    state.ended = true;
    runJumpScare('gameover', () => {
        showEndingById('report');
    });
}

function finishGame() {
    state.ended = true;
    const truth = truthRank(state.truthScore);
    const awareStageNum = awareStageOf(state.awareScore);
    if (awareStageNum === 0) {
        showEndingById('air');
        return;
    }
    if (awareStageNum >= 5 && truth === 'S') {
        runJumpScare('ending', () => {
            showEndingById('complice');
        });
        return;
    }
    if (awareStageNum >= 4 && truth !== 'S') {
        runJumpScare('ending', () => {
            showEndingById('killed');
        });
        return;
    }
    if (truth === 'B' || truth === 'C') {
        showEndingById('miss');
        return;
    }
    showEndingById('coward');
}


function runJumpScare(kind, onDone) {
    jumpScareOverlay.classList.remove('hidden');
    jumpScareCloseup.classList.add('hidden');
    jumpScareCloseup.classList.remove('jumpScareCloseupFullscreen');
    jumpScareFullscreenLayer.classList.add('hidden');
    const stateJump = { kind, onDone, start: performance.now(), frameMs: 300, done: false };
    state.jump = stateJump;
    try { jumpAudio.currentTime = 0; jumpAudio.play(); } catch (e) {}
}

function updateJumpScare(ts) {
    if (!state.jump || state.jump.done) return;
    const elapsed = ts - state.jump.start;
    const fw = 512, fh = 512;
    const approachDuration = state.jump.frameMs * 6;
    if (elapsed < approachDuration) {
        const frame = Math.min(5, Math.floor(elapsed / state.jump.frameMs));
        jumpScareCtx.clearRect(0, 0, jumpScareCanvas.width, jumpScareCanvas.height);
        if (jumpApproachSheet.complete) {
            const sx = frame * fw;
            const scales = [0.78, 0.92, 1.08, 1.24, 1.42, 1.62];
            const scale = scales[frame] || 1;
            const dw = fw * scale;
            const dh = fh * scale;
            const dx = (jumpScareCanvas.width - dw) / 2;
            const dy = jumpScareCanvas.height - dh - 8;
            jumpScareCtx.drawImage(jumpApproachSheet, sx, 0, fw, fh, dx, dy, dw, dh);
        }
        return;
    }
    if (!state.jump.closeStart) {
        if (state.jump.kind === 'ending') {
            jumpScareFullscreenCloseup.src = jumpEndingClose.src;
            jumpScareFullscreenLayer.classList.remove('hidden');
        } else {
            jumpScareFullscreenCloseup.src = jumpGameOverClose.src;
            jumpScareFullscreenLayer.classList.remove('hidden');
        }
        state.jump.closeStart = ts;
    }
    if (ts - state.jump.closeStart >= 2200) {
        jumpScareCloseup.classList.add('hidden');
        jumpScareCloseup.classList.remove('jumpScareCloseupFullscreen');
        jumpScareFullscreenLayer.classList.add('hidden');
        jumpScareOverlay.classList.add('hidden');
        state.jump.done = true;
        const cb = state.jump.onDone;
        state.jump = null;
        if (cb) cb();
    }
}

function drawVignette() {
    return;
}

function drawCharacter() {
    const evt = currentEvent();
    if (!evt || !sheetImg.complete || state.hideActor) return;
    const anim = state.move ? 'walk' : (poseMap[evt.pose] || 'idle');
    const frames = cfg.animations[anim] || cfg.animations.idle;
    const frame = frames[state.animIndex % frames.length];
    const sx = (frame % cfg.spriteColumns) * cfg.frameWidth;
    const sy = Math.floor(frame / cfg.spriteColumns) * cfg.frameHeight;
    const scale = cfg.spriteScaleByAnim[anim] || cfg.defaultSpriteScale;
    const dw = cfg.frameWidth * scale;
    const dh = cfg.frameHeight * scale;
    const yOffset = cfg.spriteYOffsetByAnim[anim] || 0;
    const xOffset = cfg.spriteXOffsetByAnim[anim] || 0;
    let x = state.currentX;
    let dy = cfg.floorY - dh + yOffset;

    if (!state.move && evt.slot === 'bed' && anim === 'sit') {
        x = cfg.xPositions.bed + 26;
        dy = cfg.floorY - dh + 8;
    }
    if (!state.move && evt.slot === 'bed' && anim === 'sleep') {
        x = cfg.xPositions.bed + 10;
        dy = cfg.floorY - dh - 52;
    }
    if (!state.move && evt.slot === 'bed' && anim === 'phone') {
        x = cfg.xPositions.bed + 26;
        dy = cfg.floorY - dh - 52;
    }
    if (!state.move && evt.slot === 'sofa' && anim === 'phone') {
        x = cfg.xPositions.sofa - 6;
        dy = cfg.floorY - dh - 54;
    }
    if (!state.move && evt.slot === 'sofa' && anim === 'eat') {
        x = cfg.xPositions.sofa - 6;
        dy = cfg.floorY - dh - 44;
    }
    if (!state.move && evt.slot === 'sofa' && anim === 'sit') {
        x = cfg.xPositions.sofa - 6;
        dy = cfg.floorY - dh - 46;
    }
    if (!state.move && evt.slot === 'toilet' && anim === 'toilet') {
        dy = cfg.floorY - dh - 60;
    }
    if (!state.move && evt.patrolRange && anim === 'walk') {
        const speed = evt.patrolSpeed || 1;
        x = targetXForEvent(evt) + Math.sin(performance.now() / 900 * speed) * evt.patrolRange;
    }

    const extraX = state.move ? (evt.moveXOffset || 0) : (evt.xOffset || 0);
    const extraY = state.move ? (evt.moveYOffset || 0) : (evt.yOffset || 0);
    x += extraX;
    dy += extraY;

    const dx = x - dw / 2 + xOffset;
    const flip = shouldFlip(anim, evt);
    ctx.save();
    if (flip) {
        ctx.translate(dx + dw, 0);
        ctx.scale(-1, 1);
        ctx.drawImage(sheetImg, sx, sy, cfg.frameWidth, cfg.frameHeight, 0, dy, dw, dh);
    } else {
        ctx.drawImage(sheetImg, sx, sy, cfg.frameWidth, cfg.frameHeight, dx, dy, dw, dh);
    }
    ctx.restore();
}

function drawScene() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (bgImg.complete) ctx.drawImage(bgImg, 0, 0, canvas.width, canvas.height);
    drawCharacter();
    drawVignette();
}

function loop(ts) {
    const dt = state.lastTs ? ts - state.lastTs : 16;
    state.lastTs = ts;
    updateAnim(dt);
    drawScene();
    updateJumpScare(ts);
    requestAnimationFrame(loop);
}

Object.entries(actionButtons).forEach(([key, btn]) => {
    btn.addEventListener('click', () => chooseAction(key));
});
nextBtn.addEventListener('click', nextEvent);
syncBottomUi();
endingRestart.addEventListener('click', () => {
    sessionStorage.setItem('observerAutoStart', '1');
    location.reload();
});
endingToTitle.addEventListener('click', () => {
    sessionStorage.removeItem('observerAutoStart');
    location.reload();
});
titleStartBtn.addEventListener('click', () => {
    hideTitleScreen();
    startIntroSequence();
});
titleCollectionBtn.addEventListener('click', () => {
    showCollectionOverlay();
});
collectionCloseBtn.addEventListener('click', () => {
    hideCollectionOverlay();
});
collectionOverlay.addEventListener('click', (event) => {
    if (event.target === collectionOverlay) hideCollectionOverlay();
});

/* ==============================================================
   導入演出シーケンス  v2 — 本編キャンバス位置基準
   - #mainView / #sceneCanvas の BoundingRect を起点にする
   - 本編コード（loadEvent / updateUi / loop）は一切変えない
   ============================================================== */
function startIntroSequence() {
    if (state.introStarted) return;
    state.introStarted = true;

    /* --- テキスト定義 --- */
    const INTRO_PAGES = [
        '引っ越してきた部屋は、思ったより静かだった。\n駅から少し離れているせいか、夜になると人の気配がほとんど消える。',
        '壁が薄いことには、すぐに気づいた。\n隣の部屋の生活音が、時々はっきり聞こえる。',
        'テレビの音。\nスマホの通話。\n時々、小さな笑い声。',
        '隣には、若い女の子が住んでいるらしい。',
        'ある日、壁に小さな隙間を見つけた。',
        '前の住人のものなのか、偶然なのかは分からない。\nただ、その穴から――\n隣の部屋が、少しだけ見える。',
        '……覗くつもりなんて、なかった。',
        'けれど、\n壁の向こうでドアの音がした。',
        'ほんの一度だけ。\n確かめるだけのつもりで、\n壁の隙間に目を近づける。',
        'それが、最初だった。'
    ];

    /* --- 要素参照 --- */
    const layer      = document.getElementById('introLayer');
    const typePhase  = document.getElementById('introTypewriter');
    const gameFrame  = document.getElementById('introGameFrame');
    const nextWrap   = document.getElementById('introNextWrap');
    const typedEl    = document.getElementById('introTypedText');
    const nextBtnEl  = document.getElementById('introNextBtn');
    const dayPhase   = document.getElementById('introDayCard');
    const holePhase  = document.getElementById('introHole');
    const holeCanvas = document.getElementById('introHoleCanvas');
    const holeMask   = document.getElementById('introHoleMask');

    /* --- 本編のキャンバス要素 --- */
    const mainView   = document.getElementById('mainView');
    const sceneEl    = document.getElementById('sceneCanvas');   // 本編 canvas

    /* ----------------------------------------------------------------
     * レイアウトヘルパー
     * introLayer は position:fixed なので、
     * getBoundingClientRect() の値をそのまま top/left に使える。
     * ---------------------------------------------------------------- */
    function getCanvasRect() {
        return sceneEl.getBoundingClientRect();
    }

    /* フェーズ1: テキストエリアをキャンバスの矩形に重ねる */
    function applyTextLayout() {
        const r = getCanvasRect();
        gameFrame.style.position = 'absolute';
        gameFrame.style.top      = r.top  + 'px';
        gameFrame.style.left     = r.left + 'px';
        gameFrame.style.width    = r.width  + 'px';
        gameFrame.style.height   = r.height + 'px';

        /* 「次へ」はキャンバス下端のすぐ下 */
        nextWrap.style.top    = (r.bottom) + 'px';
        nextWrap.style.bottom = 'auto';
    }

    /* ----------------------------------------------------------------
     * フェーズ1: タイプライター
     * ---------------------------------------------------------------- */
    let pageIndex = 0;
    let typeTimer  = null;
    let charIndex  = 0;
    const CHAR_MS  = 45;

    function showPage(idx) {
        clearTimeout(typeTimer);
        typedEl.textContent = '';
        nextBtnEl.classList.add('hidden');
        charIndex = 0;
        applyTextLayout();
        typeChar(INTRO_PAGES[idx]);
    }

    function typeChar(text) {
        if (charIndex < text.length) {
            typedEl.textContent += text[charIndex];
            charIndex++;
            typeTimer = setTimeout(() => typeChar(text), CHAR_MS);
        } else {
            nextBtnEl.classList.remove('hidden');
        }
    }

    nextBtnEl.addEventListener('click', () => {
        clearTimeout(typeTimer);
        if (charIndex < INTRO_PAGES[pageIndex].length) {
            typedEl.textContent = INTRO_PAGES[pageIndex];
            nextBtnEl.classList.remove('hidden');
            return;
        }
        pageIndex++;
        if (pageIndex < INTRO_PAGES.length) {
            showPage(pageIndex);
        } else {
            startDayPhase();
        }
    });

    /* ----------------------------------------------------------------
     * フェーズ2: 1日目カード
     * sceneCanvas の矩形に合わせて表示する
     * ---------------------------------------------------------------- */
    function startDayPhase() {
        typePhase.style.display = 'none';

        // キャンバスと同じ矩形に配置
        const r = getCanvasRect();
        dayPhase.style.top    = r.top    + 'px';
        dayPhase.style.left   = r.left   + 'px';
        dayPhase.style.width  = r.width  + 'px';
        dayPhase.style.height = r.height + 'px';

        dayPhase.classList.remove('hidden');
        setTimeout(startHolePhase, 1600);
    }

    /* ----------------------------------------------------------------
     * フェーズ3: ノゾキ穴演出
     *   - introHoleCanvas をキャンバスと同じ矩形に配置
     *   - 楕円（ellipse）でキャンバスの縦横比に合った穴を開ける
     *   - 穴がキャンバス全体を覆ったら終了
     * ---------------------------------------------------------------- */
    function startHolePhase() {
        dayPhase.classList.add('hidden');
        holePhase.classList.remove('hidden');

        const r = getCanvasRect();

        // introHoleCanvas をキャンバスと完全一致する矩形に
        holeCanvas.width  = Math.round(r.width);
        holeCanvas.height = Math.round(r.height);
        holeCanvas.style.top    = r.top    + 'px';
        holeCanvas.style.left   = r.left   + 'px';
        holeCanvas.style.width  = r.width  + 'px';
        holeCanvas.style.height = r.height + 'px';

        const holeCtx = holeCanvas.getContext('2d');

        // 穴の中心 = キャンバス中央（viewport % に変換）
        const cx = r.left + r.width  / 2;
        const cy = r.top  + r.height / 2;
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const cxPct = (cx / vw * 100).toFixed(3) + '%';
        const cyPct = (cy / vh * 100).toFixed(3) + '%';

        // 楕円の最大半径 = キャンバス半幅・半高（それぞれ + 少し余裕）
        const maxRx = r.width  / 2 + 4;
        const maxRy = r.height / 2 + 4;

        const START_SCALE = 0.04;  // 初期穴サイズ（キャンバス半径に対する比率）
        const DURATION    = 2200;
        const startTime   = performance.now();

        holeMask.style.setProperty('--hole-cx', cxPct);
        holeMask.style.setProperty('--hole-cy', cyPct);
        holeMask.style.setProperty('--hole-rx', maxRx * START_SCALE + 'px');
        holeMask.style.setProperty('--hole-ry', maxRy * START_SCALE + 'px');

        function animHole(ts) {
            const elapsed = ts - startTime;
            const t = Math.min(1, elapsed / DURATION);
            // easeInOutCubic
            const ease = t < 0.5
                ? 4 * t * t * t
                : 1 - Math.pow(-2 * t + 2, 3) / 2;

            const rx = maxRx * (START_SCALE + (1 - START_SCALE) * ease);
            const ry = maxRy * (START_SCALE + (1 - START_SCALE) * ease);

            // ノゾキ穴演出中は背景だけを表示する
            holeCtx.clearRect(0, 0, holeCanvas.width, holeCanvas.height);
            if (bgImg.complete) {
                holeCtx.drawImage(bgImg, 0, 0, holeCanvas.width, holeCanvas.height);
            }

            holeMask.style.setProperty('--hole-rx', rx + 'px');
            holeMask.style.setProperty('--hole-ry', ry + 'px');

            if (t < 1) {
                requestAnimationFrame(animHole);
            } else {
                finishIntro();
            }
        }
        requestAnimationFrame(animHole);
    }

    /* ---- 本編起動 ---- */
    function finishIntro() {
        if (state.index === 0) {
            state.hideActor = true;
            updateUi();
        }
        layer.classList.add('fade-out');
        setTimeout(() => {
            layer.style.display = 'none';
            if (state.index === 0) {
                const evt = currentEvent();
                if (evt && evt.entryFromDoor) {
                    state.currentX = cfg.xPositions.door;
                    state.move = null;
                    evt.moveDelay = 0;
                    evt.moveDuration = evt.moveDuration || 480;
                    loadEvent(true);
                } else {
                    state.hideActor = false;
                    updateUi();
                }
            }
        }, 650);
    }

    /* 本編は先に起動しておく（introLayer が消えた瞬間に見える） */
    loadEvent();
    updateUi();
    requestAnimationFrame(loop);

    /* 導入スタート（本編 DOM がレイアウト済みになってから） */
    requestAnimationFrame(() => showPage(0));
}

renderEndingGallery();
showTitleScreen();
if (sessionStorage.getItem('observerAutoStart') === '1') {
    sessionStorage.removeItem('observerAutoStart');
    hideTitleScreen();
    startIntroSequence();
}
