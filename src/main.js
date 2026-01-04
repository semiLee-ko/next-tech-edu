import './styles/dos.css';
import './styles/terminal.css';
import './styles/animations.css';
import './styles/ui.css';
import './styles/glitch.css';
import './styles/narration.css';
import './styles/prologue.css';
import './styles/terms.css';
import './styles/boot.css';
import './styles/bottom-menu.css';
import './styles/chapter-splash.css';
import GameState from './GameState.js';
import ChapterLoader from './ChapterLoader.js';
import NarrationSystem from './NarrationSystem.js';
import { createSVGIcon } from './SVGIcons.js';
import { createStatsDisplay, updateStatsDisplay, showTermCollectedNotification, showChapterSplash } from './UIComponents.js';
import { showEncyclopediaModal } from './Encyclopedia.js';
import { createBottomMenu, updateSurvivalPoints } from './BottomMenu.js';
import { addScreenNoise, showXMessage, showXResponse, setStatusOnline } from './HackingEffects.js';
import { showPrologue } from './Prologue.js';
import { highlightTermsInText } from './TermPopup.js';

// 게임 초기화
console.log('🎮 호모 데우스 - 시작');
console.log('Granite SDK:', window.__GRANITE_NATIVE_EMITTER ? '✓' : '✗');

// 게임 시스템
const gameState = new GameState();
const chapterLoader = new ChapterLoader();
const narration = new NarrationSystem();

// 전역 접근을 위해 window에 저장
window.gameContext = { gameState, chapterLoader, narration };

// 앱 컨테이너
const app = document.getElementById('app');

// 프롤로그 시작
showPrologue().then(() => {
    showDisclaimer().then(() => {
        console.log('게임 시작!');
        initGame();
    });
});

function showDisclaimer() {
    return new Promise(resolve => {
        app.innerHTML = `
            <div class="disclaimer-overlay">
                <div class="disclaimer-box">
                    <div class="disclaimer-header">
                        <span class="disclaimer-warning-icon">
                            <svg width="24" height="24" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M8 2L14 14H2L8 2Z" stroke="#000" stroke-width="1.5" fill="none"/>
                                <line x1="8" y1="6" x2="8" y2="10" stroke="#000" stroke-width="1.5"/>
                                <rect x="7.25" y="11" width="1.5" height="1.5" fill="#000"/>
                            </svg>
                        </span>
                        중요 안내
                    </div>
                    <div class="disclaimer-content">
                        <p>본 게임은 <strong>교육 및 엔터테인먼트 목적</strong>의 시뮬레이션입니다.</p>
                        <ul>
                            <li>✗ 실제 투자 권유가 아닙니다</li>
                            <li>✗ 게임 내 모든 자산은 가상입니다</li>
                            <li>✗ 실제 금융 상품과 무관합니다</li>
                            <li>✓ 미래 기술 학습이 주 목적입니다</li>
                        </ul>
                    </div>
                    <button class="disclaimer-btn" id="disclaimerAccept">
                        시작하기
                    </button>
                </div>
            </div>
        `;

        document.getElementById('disclaimerAccept').onclick = () => {
            resolve();
        };
    });
}

async function initGame() {
    app.innerHTML = `
        <div class="terminal">
            <div class="terminal-header">
                <span class="terminal-title">
                    <span id="terminal-status-dot" class="terminal-status-dot status-online"></span>
                    SYSTEM TERMINAL v4.5.6
                </span>
            </div>
            <div class="terminal-content" id="terminal-content">
            </div>
        </div>
    `;

    const content = document.getElementById('terminal-content');

    // 부팅 메시지 애니메이션
    const bootMessages = [
        '> BOOTING SYSTEM...',
        '> LOADING MEMORY BANKS...',
        '> INITIALIZING NEURAL INTERFACE...',
        '> LOADING CHAPTER DATA...'
    ];

    for (const msg of bootMessages) {
        const p = document.createElement('p');
        p.className = 'boot-message';
        content.appendChild(p);

        // 한 글자씩 타이핑
        for (let i = 0; i < msg.length; i++) {
            p.textContent += msg[i];
            await new Promise(r => setTimeout(r, 20)); // 글자별 20ms
        }
        await new Promise(r => setTimeout(r, 100)); // 다음 줄 전 잠깐 대기
    }

    // 데이터 로드
    const loaded = await chapterLoader.loadAllData();

    if (loaded) {
        const p = document.createElement('p');
        p.className = 'boot-complete';
        content.appendChild(p);

        const readyMsg = '> SYSTEM READY';
        for (let i = 0; i < readyMsg.length; i++) {
            p.textContent += readyMsg[i];
            await new Promise(r => setTimeout(r, 20));
        }
        await new Promise(r => setTimeout(r, 500));

        // 능력치 패널 생성 (초기에는 숨김)
        const statsDisplay = createStatsDisplay(gameState.stats, gameState.resources);
        document.body.appendChild(statsDisplay);


        // 패널 숨기기
        const statsPanel = statsDisplay.querySelector('.stats-panel');
        if (statsPanel) statsPanel.style.display = 'none';

        // 하단 메뉴 바 생성 (초기에는 숨김)
        const bottomMenu = createBottomMenu(gameState.resources);
        bottomMenu.classList.add('hidden-ui');
        document.body.appendChild(bottomMenu);

        // 메뉴 버튼 이벤트 리스너
        const statsMenuBtn = document.getElementById('stats-menu-btn');
        const encyclopediaMenuBtn = document.getElementById('encyclopedia-menu-btn');

        statsMenuBtn.addEventListener('click', () => {
            const statsPanel = document.getElementById('stats-panel');
            const encyclopediaModal = document.querySelector('.encyclopedia-modal');

            // 용어 도감 닫기 (열려있다면)
            if (encyclopediaModal) {
                encyclopediaModal.remove();
                encyclopediaMenuBtn.classList.remove('active');
            }

            // 능력치 패널 토글
            if (statsPanel) {
                const isHiding = statsPanel.style.display !== 'none';
                if (isHiding) {
                    statsPanel.style.display = 'none';
                    statsMenuBtn.classList.remove('active');
                } else {
                    statsPanel.style.display = 'block';
                    statsMenuBtn.classList.add('active');
                }
            }
        });

        encyclopediaMenuBtn.addEventListener('click', () => {
            const statsPanel = document.getElementById('stats-panel');
            const existingModal = document.querySelector('.encyclopedia-modal');

            // 능력치 패널 닫기 (열려있다면)
            if (statsPanel && statsPanel.style.display !== 'none') {
                statsPanel.style.display = 'none';
                statsMenuBtn.classList.remove('active');
            }

            // 도감 토글
            if (existingModal) {
                existingModal.remove();
                encyclopediaMenuBtn.classList.remove('active');
            } else {
                showEncyclopediaModal();
                encyclopediaMenuBtn.classList.add('active');
            }
        });

        // 해킹 효과용 노이즈 레이어 추가
        addScreenNoise();

        // 나레이션 패널 표시 (초기에는 숨김)
        narration.show();
        if (narration.panel) narration.panel.classList.add('hidden-ui');

        // 용어 도감 이벤트 리스너
        window.addEventListener('show-encyclopedia', () => {
            showEncyclopediaModal();
        });

        // 2초 후 챕터 1 시작
        setTimeout(() => {
            startChapter(1);
        }, 2000);
    } else {
        const p = document.createElement('p');
        p.style.color = '#ff0000';
        p.textContent = '> ERROR: Failed to load game data';
        content.appendChild(p);
    }
}

async function startChapter(chapterNumber) {
    const chapter = chapterLoader.getChapterByNumber(chapterNumber);
    if (!chapter) {
        console.error('챕터를 찾을 수 없습니다:', chapterNumber);
        return;
    }

    gameState.currentChapter = chapterNumber;
    const content = document.getElementById('terminal-content');
    content.innerHTML = '';

    // 시스템 상태 복구 (초록색 깜빡임)
    setStatusOnline();

    // 챕터 시작 시간 기록
    const startTime = Date.now();

    // 챕터 인트로 스플래시 표시 (나레이션 대신 중앙에 표시)
    await showChapterSplash(
        chapterLoader.phaseNumber,
        chapterLoader.phaseTitle,
        chapter.number,
        chapter.title
    );

    // 하단 UI 표시 (스플래시 페이드 아웃 시점에 맞춰)
    const bottomMenu = document.querySelector('.bottom-menu');
    const narrationPanel = document.getElementById('narration-panel');
    if (bottomMenu) bottomMenu.classList.remove('hidden-ui');
    if (narrationPanel) narrationPanel.classList.remove('hidden-ui');

    // 생존 포인트 표시 여부 결정
    const survivalPoints = document.getElementById('survival-points');
    if (survivalPoints) {
        // 챕터 1이거나 아직 포인트가 없는 경우 숨김
        if (chapter.number === 1 || gameState.resources <= 0) {
            survivalPoints.style.visibility = 'hidden';
            survivalPoints.style.opacity = '0';
        } else {
            // 그 외(챕터 2 이상이면서 포인트가 있을 때)에는 표시
            survivalPoints.style.visibility = 'visible';
            survivalPoints.style.opacity = '1';
        }
    }

    // 챕터 내용을 터미널에 표시
    showChapterContent(chapter, content, startTime);
}

// 여러 나레이션을 순차적으로 표시하는 헬퍼 함수
async function playNarrations(texts) {
    if (!texts || !Array.isArray(texts) || texts.length === 0) return;

    for (const text of texts) {
        await new Promise(resolve => {
            narration.showNarration(text, resolve);
        });
    }
}

async function showChapterContent(chapter, content, startTime) {
    // 챕터 인트로를 터미널에 타이핑 (용어 하이라이트 적용)
    const highlightedIntro = highlightTermsInText(chapter.content.intro, chapter.keywords);

    const introText = `
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

${highlightedIntro}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    `.trim();

    // innerHTML로 설정하여 하이라이트된 용어가 클릭 가능하도록 하되, 타이핑 효과 적용
    const introDiv = document.createElement('div');
    content.appendChild(introDiv);
    await typeHTML(introDiv, introText, 15);

    // X 메시지가 있는 경우 해킹 효과와 함께 터미널에 표시
    if (chapter.has_x_message && chapter.content.x_message) {
        await showXMessage(chapter.content.x_message, content);

        // X 메시지 이후 텍스트
        if (chapter.content.after_x) {
            const highlightedAfterX = highlightTermsInText(chapter.content.after_x, chapter.keywords);
            const afterDiv = document.createElement('div');
            afterDiv.innerHTML = highlightedAfterX;
            content.appendChild(afterDiv);
        }
    }

    // 1. 챕터 인트로 타이핑 후 나레이션 (후속 생각)
    if (chapter.content.after_intro_narrations) {
        await playNarrations(chapter.content.after_intro_narrations);
    }

    // 2. 선택지 표시 직전 나레이션 (고민/결정)
    if (chapter.content.pre_choice_narrations) {
        await playNarrations(chapter.content.pre_choice_narrations);
    } else {
        // 기본값 유지
        await playNarrations(["어떻게 해야 할까..."]);
    }

    // 선택지 표시
    showChoices(chapter.choices, chapter.id, startTime);
}

// HTML 태그를 인식하는 타이핑 효과
function typeHTML(element, html, speed = 20) {
    return new Promise(resolve => {
        let i = 0;
        let isTag = false;
        let currentHTML = "";

        function type() {
            if (i < html.length) {
                const char = html[i];
                if (char === "<") isTag = true;

                currentHTML += char;

                if (char === ">") isTag = false;

                if (isTag) {
                    i++;
                    type(); // 태그는 한 번에 처리
                } else {
                    element.innerHTML = currentHTML;
                    element.scrollTop = element.scrollHeight;
                    i++;
                    setTimeout(type, speed);
                }
            } else {
                resolve();
            }
        }
        type();
    });
}

function showChoices(choices, chapterId, startTime) {
    const content = document.getElementById('terminal-content');

    // 기존 선택지 제거 (중복 방지)
    const existingChoices = content.querySelector('.choices-container');
    if (existingChoices) {
        existingChoices.remove();
    }

    const choicesDiv = document.createElement('div');
    choicesDiv.className = 'choices-container';

    choices.forEach((choice, index) => {
        const btn = document.createElement('button');
        btn.className = 'choice-btn';
        btn.textContent = choice.text;
        btn.onclick = () => handleChoice(choice, chapterId, startTime);

        // 키보드 단축키
        btn.dataset.key = index + 1;
        choicesDiv.appendChild(btn);
    });

    content.appendChild(choicesDiv);

    // 선택지로 스크롤
    content.scrollTop = content.scrollHeight;

    // 키보드 이벤트
    const handler = (e) => {
        const key = parseInt(e.key);
        if (key >= 1 && key <= choices.length) {
            handleChoice(choices[key - 1], chapterId, startTime);
            document.removeEventListener('keydown', handler);
        }
    };
    document.addEventListener('keydown', handler);
}

async function handleChoice(choice, chapterId, startTime) {
    // 결정 시간 계산
    const decisionTime = Date.now() - startTime;

    // 게임 상태 업데이트
    gameState.updateStats(choice.stat_changes);
    gameState.recordChoice(chapterId, choice.id, decisionTime);

    // 챕터의 용어 자동 수집
    const chapter = chapterLoader.getChapter(chapterId);
    if (chapter && chapter.keywords) {
        chapter.keywords.forEach(keyword => {
            const term = chapterLoader.terms.find(t =>
                t.name.includes(keyword) || keyword.includes(t.name)
            );
            if (term && !gameState.collectedTerms.has(term.id)) {
                gameState.collectTerm(term.id);
                showTermCollectedNotification(term.name);
            }
        });
    }


    // UI 업데이트
    updateSurvivalPoints(gameState.resources);
    updateStatsDisplay(gameState.stats, gameState.resources);

    console.log('선택:', choice.text);
    console.log('능력치 변화:', choice.stat_changes);
    console.log('결정 시간:', decisionTime, 'ms');

    const content = document.getElementById('terminal-content');
    content.innerHTML = '';

    // 능력치 이름 한글 매핑
    const statNames = {
        resource_management: '자원 관리',
        crisis_response: '위기 대응',
        adaptation_speed: '적응 속도',
        pattern_recognition: '패턴 인식',
        system_trust: '시스템 신뢰',
        empathy_level: '공감 능력',
        curiosity_drive: '호기심',
        resources: '생존 포인트'
    };

    // 능력치 변화 텍스트
    const statChangesText = choice.stat_changes
        .map(sc => {
            const name = statNames[sc.stat] || sc.stat;
            const sign = sc.value > 0 ? '+' : '';
            const suffix = sc.stat === 'resources' ? 'P' : '';
            return `<div class="stat-change-item">${name}: ${sign}${sc.value}${suffix}</div>`;
        })
        .join('');

    // 결과 텍스트에 용어 하이라이트 적용
    const highlightedResult = highlightTermsInText(choice.result, chapter.keywords);

    // 결과를 터미널에 표시
    const resultHTML = `
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
[선택 완료]

${highlightedResult}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
<div class="stat-changes-label">능력치 변화:</div>
<div class="stat-changes-list">
${statChangesText}
</div>

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    `.trim();

    // innerHTML로 설정하여 하이라이트된 용어가 클릭 가능하도록 하되, 타이핑 효과 적용
    const resultDiv = document.createElement('div');
    content.appendChild(resultDiv);
    await typeHTML(resultDiv, resultHTML, 15);

    // 생존 포인트 영역 노출 (챕터 1 결과가 모두 타이핑된 후)
    const survivalPoints = document.getElementById('survival-points');
    if (survivalPoints && (gameState.resources > 0 || chapterId === 'ch01')) {
        survivalPoints.style.visibility = 'visible';
        survivalPoints.style.opacity = '1';
    }

    // 약간의 딜레이 후 다음 진행
    setTimeout(async () => {
        // X 응답이 있는 경우 터미널에 표시
        if (choice.has_x_response) {
            const xResponseMatch = choice.result.match(/X: "(.+?)"/);
            if (xResponseMatch) {
                const xMessage = xResponseMatch[1];
                await showXResponse(xMessage, content);
            }
        }

        // 3. 결과 확인 후 나레이션 (다음 챕터로 넘어가기 전 생각)
        if (chapter.content.after_result_narrations) {
            await playNarrations(chapter.content.after_result_narrations);
        } else {
            // 기본값 유지
            const nextChapter = gameState.currentChapter + 1;
            if (chapterLoader.getChapterByNumber(nextChapter)) {
                await playNarrations(["다음으로 넘어가야겠어..."]);
            } else {
                await playNarrations(["여기까지가 끝인가... 더 이상 진행할 수 없다."]);
            }
        }

        // 다음 챕터 진행
        const nextChapter = gameState.currentChapter + 1;
        if (chapterLoader.getChapterByNumber(nextChapter)) {
            setTimeout(() => {
                startChapter(nextChapter);
            }, 500);
        }
    }, 1000);
}

