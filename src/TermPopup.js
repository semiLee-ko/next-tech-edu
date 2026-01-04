// 용어 팝업 시스템

// 용어 팝업 표시
export function showTermPopup(termId) {
    const { chapterLoader } = window.gameContext;
    const term = chapterLoader.getTerm(termId);

    if (!term) return;

    // 오버레이 생성
    const overlay = document.createElement('div');
    overlay.className = 'term-popup-overlay';

    // 팝업 생성
    const popup = document.createElement('div');
    popup.className = 'term-popup';
    popup.innerHTML = `
        <div class="term-popup-header">
            <div class="term-popup-title">${term.name}</div>
            <button class="term-popup-close" id="close-term-popup">✕ 닫기</button>
        </div>
        <div class="term-popup-content">
            ${term.full_name ? `<p style="color: #00aa00; font-style: italic;">${term.full_name}</p>` : ''}
            
            <h4>📝 정의</h4>
            <p>${term.definition}</p>
            
            <h4>🌍 실제 사례</h4>
            <ul>
                ${term.real_world_examples.map(ex => `<li>${ex}</li>`).join('')}
            </ul>
            
            <h4>🎮 게임 내 역할</h4>
            <p>${term.game_context}</p>
        </div>
    `;

    document.body.appendChild(overlay);
    document.body.appendChild(popup);

    // 닫기 이벤트
    const closeBtn = document.getElementById('close-term-popup');
    const closePopup = () => {
        popup.remove();
        overlay.remove();
    };

    closeBtn.onclick = closePopup;
    overlay.onclick = closePopup;

    // ESC 키로 닫기
    const escHandler = (e) => {
        if (e.key === 'Escape') {
            closePopup();
            document.removeEventListener('keydown', escHandler);
        }
    };
    document.addEventListener('keydown', escHandler);
}

// 텍스트에서 용어를 찾아 하이라이트 처리
export function highlightTermsInText(text, keywords) {
    const { chapterLoader } = window.gameContext;
    if (!keywords || keywords.length === 0 || !text) return text;

    let result = text;
    const processedTerms = new Set();

    keywords.forEach(keyword => {
        const term = chapterLoader.terms.find(t =>
            t.name.toLowerCase().includes(keyword.toLowerCase()) ||
            keyword.toLowerCase().includes(t.name.toLowerCase())
        );

        if (term && !processedTerms.has(term.id)) {
            processedTerms.add(term.id);

            // 먼저 용어 전체 이름으로 매칭 시도
            const escapedFullName = term.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            const fullNameRegex = new RegExp(`(${escapedFullName})`, 'gi');

            if (text.match(fullNameRegex)) {
                // 전체 이름 매칭
                result = result.replace(fullNameRegex,
                    `<span class="term-highlight" onclick="window.showTermPopup('${term.id}')" title="클릭: ${term.name}">$1</span>`
                );
            } else {
                // 전체 이름이 없으면 개별 단어로 매칭
                const words = term.name.split(' ');

                words.forEach(word => {
                    if (word.length > 1 && !result.includes(`>${word}<`)) {
                        const escapedWord = word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
                        const regex = new RegExp(`(${escapedWord})`, 'gi');
                        result = result.replace(regex,
                            `<span class="term-highlight" onclick="window.showTermPopup('${term.id}')" title="클릭: ${term.name}">$1</span>`
                        );
                    }
                });
            }
        }
    });

    return result;
}

// 전역으로 노출
window.showTermPopup = showTermPopup;

export default {
    showTermPopup,
    highlightTermsInText
};
