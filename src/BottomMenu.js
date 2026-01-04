// 하단 메뉴 바 생성
export function createBottomMenu(resources) {
    const menu = document.createElement('div');
    menu.className = 'bottom-menu';
    menu.id = 'bottom-menu';

    // 왼쪽: 생존 포인트
    const leftSection = document.createElement('div');
    leftSection.className = 'menu-left';
    leftSection.innerHTML = `
        <div class="survival-points" id="survival-points" style="visibility: hidden; opacity: 0;">생존 포인트: ${resources}P</div>
    `;

    // 오른쪽: 버튼들
    const rightSection = document.createElement('div');
    rightSection.className = 'menu-right';

    // 능력치 버튼 (SVG 아이콘만)
    const statsBtn = document.createElement('button');
    statsBtn.className = 'menu-btn';
    statsBtn.id = 'stats-menu-btn';
    statsBtn.title = '능력치';
    statsBtn.innerHTML = `
        <svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg">
            <rect x="2" y="10" width="3" height="4"/>
            <rect x="6" y="7" width="3" height="7"/>
            <rect x="10" y="4" width="3" height="10"/>
        </svg>
    `;

    // 용어사전 버튼 (SVG 아이콘만)
    const encyclopediaBtn = document.createElement('button');
    encyclopediaBtn.className = 'menu-btn';
    encyclopediaBtn.id = 'encyclopedia-menu-btn';
    encyclopediaBtn.title = '용어 도감';
    encyclopediaBtn.innerHTML = `
        <svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg">
            <rect x="3" y="2" width="10" height="12" fill="none" stroke-width="1"/>
            <line x1="8" y1="2" x2="8" y2="14" stroke-width="1"/>
            <line x1="5" y1="5" x2="7" y2="5" stroke-width="1"/>
            <line x1="9" y1="5" x2="11" y2="5" stroke-width="1"/>
        </svg>
    `;

    rightSection.appendChild(statsBtn);
    rightSection.appendChild(encyclopediaBtn);

    menu.appendChild(leftSection);
    menu.appendChild(rightSection);

    return menu;
}

// 생존 포인트 업데이트
export function updateSurvivalPoints(resources) {
    const pointsEl = document.getElementById('survival-points');
    if (pointsEl) {
        pointsEl.textContent = `생존 포인트: ${resources}P`;
    }
}
