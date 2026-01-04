// 능력치 표시 UI
export function createStatsDisplay(stats, resources) {
    const statsDiv = document.createElement('div');
    statsDiv.className = 'stats-display';
    statsDiv.id = 'stats-display';

    statsDiv.innerHTML = `
        <div class="stats-panel" id="stats-panel" style="display: none;">
            <div class="stats-category">
                <h3>생존 능력</h3>
                <div class="stat-bar">
                    <span>자원 관리</span>
                    <div class="bar"><div class="fill" style="width: ${stats.resource_management}%"></div></div>
                    <span>${stats.resource_management}</span>
                </div>
                <div class="stat-bar">
                    <span>위기 대응</span>
                    <div class="bar"><div class="fill" style="width: ${stats.crisis_response}%"></div></div>
                    <span>${stats.crisis_response}</span>
                </div>
                <div class="stat-bar">
                    <span>적응 속도</span>
                    <div class="bar"><div class="fill" style="width: ${stats.adaptation_speed}%"></div></div>
                    <span>${stats.adaptation_speed}</span>
                </div>
            </div>
            
            <div class="stats-category">
                <h3>AI 적응력</h3>
                <div class="stat-bar">
                    <span>패턴 인식</span>
                    <div class="bar"><div class="fill" style="width: ${stats.pattern_recognition}%"></div></div>
                    <span>${stats.pattern_recognition}</span>
                </div>
                <div class="stat-bar">
                    <span>시스템 신뢰</span>
                    <div class="bar"><div class="fill" style="width: ${stats.system_trust}%"></div></div>
                    <span>${stats.system_trust}</span>
                </div>
            </div>
            
            <div class="stats-category">
                <h3>인간성 지표</h3>
                <div class="stat-bar">
                    <span>공감 능력</span>
                    <div class="bar"><div class="fill" style="width: ${stats.empathy_level}%"></div></div>
                    <span>${stats.empathy_level}</span>
                </div>
                <div class="stat-bar">
                    <span>호기심</span>
                    <div class="bar"><div class="fill" style="width: ${stats.curiosity_drive}%"></div></div>
                    <span>${stats.curiosity_drive}</span>
                </div>
            </div>
        </div>
    `;

    return statsDiv;
}

// 능력치 업데이트
export function updateStatsDisplay(stats, resources) {
    const existing = document.getElementById('stats-display');
    if (existing) {
        // 기존 요소만 업데이트
        const resourceSpan = existing.querySelector('.stats-header span');
        if (resourceSpan) {
            resourceSpan.textContent = `생존 포인트: ${resources}P`;
        }

        // 각 능력치 바 업데이트
        const fillElements = existing.querySelectorAll('.fill');
        const statKeys = [
            'resource_management', 'crisis_response', 'adaptation_speed',
            'pattern_recognition', 'system_trust',
            'empathy_level', 'curiosity_drive'
        ];

        fillElements.forEach((fill, index) => {
            if (statKeys[index]) {
                fill.style.width = `${stats[statKeys[index]]}%`;
                const statValue = fill.parentElement.nextElementSibling;
                if (statValue) {
                    statValue.textContent = stats[statKeys[index]];
                }
            }
        });
    }
}

// 용어 도감 UI
export function createEncyclopediaButton() {
    const bookIcon = `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="3" y="2" width="10" height="12" stroke="#000000" stroke-width="1" fill="none"/>
        <line x1="8" y1="2" x2="8" y2="14" stroke="#000000" stroke-width="1"/>
        <line x1="5" y1="5" x2="7" y2="5" stroke="#000000" stroke-width="1"/>
        <line x1="9" y1="5" x2="11" y2="5" stroke="#000000" stroke-width="1"/>
    </svg>`;

    const btn = document.createElement('button');
    btn.className = 'encyclopedia-btn';
    btn.id = 'encyclopedia-btn';
    btn.innerHTML = `${bookIcon}<span>용어 도감</span>`;

    btn.onclick = () => {
        showEncyclopedia();
    };

    return btn;
}

// 용어 도감 표시
export function showEncyclopedia() {
    // 이 함수는 main.js에서 구현됩니다
    const event = new CustomEvent('show-encyclopedia');
    window.dispatchEvent(event);
}

// 용어 수집 알림
export function showTermCollectedNotification(termName) {
    const newIcon = `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="8" cy="8" r="6" stroke="#ffff00" stroke-width="1" fill="none"/>
        <text x="8" y="11" font-family="monospace" font-size="10" fill="#ffff00" text-anchor="middle">N</text>
    </svg>`;

    const notification = document.createElement('div');
    notification.className = 'term-notification';
    notification.innerHTML = `
        <div class="notification-content">
            ${newIcon}
            새로운 용어 수집!
            <br>
            <strong>${termName}</strong>
        </div>
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.classList.add('show');
    }, 100);

    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// 챕터 스플래시 화면 표시
export function showChapterSplash(phaseNum, phaseTitle, chapterNum, chapterTitle) {
    return new Promise(resolve => {
        const overlay = document.createElement('div');
        overlay.className = 'chapter-splash-overlay';
        overlay.innerHTML = `
            <div class="chapter-splash-content">
                <div class="chapter-splash-phase">PHASE ${phaseNum}. ${phaseTitle}</div>
                <div class="chapter-splash-number">CHAPTER ${chapterNum}</div>
                <div class="chapter-splash-title">${chapterTitle}</div>
            </div>
        `;
        document.body.appendChild(overlay);

        // 강제 리플로우 후 클래스 추가 (fade in)
        overlay.offsetHeight;
        overlay.classList.add('show');

        // 3초 후 fade out 및 제거
        setTimeout(() => {
            overlay.classList.remove('show');
            resolve(); // 페이드 아웃 시작할 때 resolve하여 다른 UI와 동기화
            setTimeout(() => {
                overlay.remove();
            }, 1000); // fade out 트랜지션 시간
        }, 2000); // 제목 유지 시간
    });
}
