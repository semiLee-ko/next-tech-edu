// 용어 도감 모달 표시
function showEncyclopediaModal() {
    const { chapterLoader, gameState } = window.gameContext;
    const stats = chapterLoader.getCollectionStats(gameState.collectedTerms);

    const modal = document.createElement('div');
    modal.className = 'encyclopedia-modal';
    modal.innerHTML = `
        <div class="encyclopedia-content">
            <div class="encyclopedia-header">
                <h2>
                    <svg width="20" height="20" viewBox="0 0 16 16" style="display: inline-block; vertical-align: middle; margin-right: 8px;" fill="#00ff00">
                        <rect x="3" y="2" width="10" height="12" fill="none" stroke="#00ff00" stroke-width="1"/>
                        <line x1="8" y1="2" x2="8" y2="14" stroke="#00ff00" stroke-width="1"/>
                        <line x1="5" y1="5" x2="7" y2="5" stroke="#00ff00" stroke-width="1"/>
                        <line x1="9" y1="5" x2="11" y2="5" stroke="#00ff00" stroke-width="1"/>
                    </svg>
                    기술 용어 도감
                </h2>
                <button class="close-btn" id="close-encyclopedia">닫기</button>
            </div>
            
            <div class="collection-stats">
                <p>수집률: ${stats.collected}/${stats.total} (${stats.percentage.toFixed(0)}%)</p>
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${stats.percentage}%"></div>
                </div>
            </div>
            
            <div class="term-list" id="term-list">
                ${renderTermList()}
            </div>
        </div>
    `;

    document.body.appendChild(modal);

    // 닫기 버튼
    document.getElementById('close-encyclopedia').onclick = () => {
        modal.remove();
        // 하단 메뉴 버튼 상태 연동
        const encyclopediaBtn = document.getElementById('encyclopedia-menu-btn');
        if (encyclopediaBtn) encyclopediaBtn.classList.remove('active');
    };

    // 오버레이 클릭으로 닫기
    modal.onclick = (e) => {
        if (e.target === modal) {
            modal.remove();
            // 하단 메뉴 버튼 상태 연동
            const encyclopediaBtn = document.getElementById('encyclopedia-menu-btn');
            if (encyclopediaBtn) encyclopediaBtn.classList.remove('active');
        }
    };
}

// 용어 목록 렌더링
function renderTermList() {
    const { chapterLoader, gameState } = window.gameContext;
    const terms = chapterLoader.terms;
    if (!terms) return '<p>용어를 불러올 수 없습니다.</p>';

    return terms.map(term => {
        const isCollected = gameState.collectedTerms.has(term.id);
        const icon = isCollected
            ? '<svg width="16" height="16" viewBox="0 0 16 16" style="display: inline-block; vertical-align: middle; margin-right: 4px;" fill="#00ff00"><path d="M13 4L6 11L3 8"/><polyline points="13 4 6 11 3 8" fill="none" stroke="#00ff00" stroke-width="2"/></svg>'
            : '<svg width="16" height="16" viewBox="0 0 16 16" style="display: inline-block; vertical-align: middle; margin-right: 4px;" fill="#666"><rect x="4" y="6" width="8" height="6" fill="#666"/><path d="M6 6V4a2 2 0 0 1 4 0v2" fill="none" stroke="#666" stroke-width="1.5"/></svg>';

        return `
            <div class="term-item ${isCollected ? '' : 'locked'}" ${isCollected ? `onclick="showTermDetail('${term.id}')"` : ''}>
                <h3>${icon} ${term.name}</h3>
                <p>${isCollected ? term.definition.substring(0, 60) + '...' : '???'}</p>
            </div>
        `;
    }).join('');
}

// 용어 상세 보기
window.showTermDetail = function (termId) {
    const { chapterLoader } = window.gameContext;
    const term = chapterLoader.getTerm(termId);
    if (!term) return;

    const modal = document.createElement('div');
    modal.className = 'encyclopedia-modal';
    modal.innerHTML = `
        <div class="encyclopedia-content">
            <div class="encyclopedia-header">
                <h2>📖 ${term.name}</h2>
                <button class="close-btn" id="close-term-detail">닫기</button>
            </div>
            
            <div style="color: #00ff00; line-height: 1.6;">
                ${term.full_name ? `<p style="color: #00aa00; margin-bottom: 15px;">${term.full_name}</p>` : ''}
                
                <h3 style="color: #00ff00; margin-top: 20px; border-bottom: 1px solid #00ff00; padding-bottom: 5px;">정의</h3>
                <p>${term.definition}</p>
                
                <h3 style="color: #00ff00; margin-top: 20px; border-bottom: 1px solid #00ff00; padding-bottom: 5px;">실제 사례</h3>
                <ul style="margin-left: 20px;">
                    ${term.real_world_examples.map(ex => `<li>${ex}</li>`).join('')}
                </ul>
                
                <h3 style="color: #00ff00; margin-top: 20px; border-bottom: 1px solid #00ff00; padding-bottom: 5px;">게임 내 역할</h3>
                <p>${term.game_context}</p>
                
                <h3 style="color: #00ff00; margin-top: 20px; border-bottom: 1px solid #00ff00; padding-bottom: 5px;">등장 챕터</h3>
                <p>${term.appeared_in_chapters.join(', ')}</p>
                
                ${term.related_terms.length > 0 ? `
                    <h3 style="color: #00ff00; margin-top: 20px; border-bottom: 1px solid #00ff00; padding-bottom: 5px;">관련 용어</h3>
                    <p>${term.related_terms.map(id => {
        const relatedTerm = chapterLoader.getTerm(id);
        return relatedTerm ? `→ ${relatedTerm.name}` : '';
    }).filter(Boolean).join('<br>')}</p>
                ` : ''}
            </div>
        </div>
    `;

    document.body.appendChild(modal);

    document.getElementById('close-term-detail').onclick = () => {
        modal.remove();
    };

    modal.onclick = (e) => {
        if (e.target === modal) {
            modal.remove();
        }
    };
};

export { showEncyclopediaModal };
