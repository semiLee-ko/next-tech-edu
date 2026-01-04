// 간단한 부팅 효과 추가 스크립트
// main.js의 initGame 함수 시작 부분에 추가

// 사용법:
// 1. main.js에서 boot-sequence div를 제거
// 2. 이 함수를 initGame 시작 부분에 호출

async function animateBootSequence() {
    const content = document.getElementById('terminal-content');
    content.innerHTML = ''; // 기존 내용 제거

    const messages = [
        '> BOOTING SYSTEM...',
        '> LOADING MEMORY BANKS...',
        '> INITIALIZING NEURAL INTERFACE...',
        '> LOADING CHAPTER DATA...'
    ];

    for (const msg of messages) {
        const p = document.createElement('p');
        p.style.color = '#00aa00';
        p.style.margin = '5px 0';
        content.appendChild(p);

        // 한 글자씩 타이핑
        for (let i = 0; i < msg.length; i++) {
            p.textContent += msg[i];
            await new Promise(r => setTimeout(r, 30));
        }

        await new Promise(r => setTimeout(r, 400));
    }
}

// 용어 하이라이트 중첩 방지 - 간단한 버전
function simpleHighlightTerms(text, keywords, chapterLoader) {
    if (!keywords || !text) return text;

    let result = text;
    const processed = new Set();

    keywords.forEach(kw => {
        const term = chapterLoader.terms.find(t =>
            t.name.toLowerCase().includes(kw.toLowerCase()) ||
            kw.toLowerCase().includes(t.name.toLowerCase())
        );

        if (term && !processed.has(term.id)) {
            processed.add(term.id);

            // 용어 이름의 각 단어를 하이라이트
            term.name.split(' ').forEach(word => {
                if (word.length > 1 && !result.includes(`>${word}<`)) {
                    const regex = new RegExp(`(${word})`, 'g');
                    result = result.replace(regex,
                        `<span class="term-highlight" onclick="window.showTermPopup('${term.id}')">${word}</span>`
                    );
                }
            });
        }
    });

    return result;
}
