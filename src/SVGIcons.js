// SVG 아이콘 생성 함수들

export const SVGIcons = {
    // 능력치 아이콘
    stats: `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="2" y="10" width="3" height="4" fill="#00ff00"/>
        <rect x="6" y="7" width="3" height="7" fill="#00ff00"/>
        <rect x="10" y="4" width="3" height="10" fill="#00ff00"/>
    </svg>`,

    // 용어 도감 아이콘
    book: `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="3" y="2" width="10" height="12" stroke="#00ff00" stroke-width="1" fill="none"/>
        <line x1="8" y1="2" x2="8" y2="14" stroke="#00ff00" stroke-width="1"/>
        <line x1="5" y1="5" x2="7" y2="5" stroke="#00ff00" stroke-width="1"/>
        <line x1="9" y1="5" x2="11" y2="5" stroke="#00ff00" stroke-width="1"/>
        <line x1="5" y1="7" x2="7" y2="7" stroke="#00ff00" stroke-width="1"/>
        <line x1="9" y1="7" x2="11" y2="7" stroke="#00ff00" stroke-width="1"/>
    </svg>`,

    // 경고 아이콘
    warning: `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M8 2L14 14H2L8 2Z" stroke="#ff0000" stroke-width="1" fill="none"/>
        <line x1="8" y1="6" x2="8" y2="10" stroke="#ff0000" stroke-width="1"/>
        <rect x="7.5" y="11" width="1" height="1" fill="#ff0000"/>
    </svg>`,

    // 체크 아이콘
    check: `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
        <polyline points="3,8 6,11 13,4" stroke="#00ff00" stroke-width="2" fill="none"/>
    </svg>`,

    // 잠금 아이콘
    lock: `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="5" y="7" width="6" height="6" stroke="#666666" stroke-width="1" fill="none"/>
        <path d="M6 7V5C6 3.89543 6.89543 3 8 3C9.10457 3 10 3.89543 10 5V7" stroke="#666666" stroke-width="1" fill="none"/>
        <rect x="7.5" y="9.5" width="1" height="2" fill="#666666"/>
    </svg>`,

    // 새로운 아이템 아이콘
    newItem: `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="8" cy="8" r="6" stroke="#ffff00" stroke-width="1" fill="none"/>
        <text x="8" y="11" font-family="monospace" font-size="10" fill="#ffff00" text-anchor="middle">N</text>
    </svg>`,

    // 학습 포인트 아이콘
    learn: `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="8" cy="5" r="2" stroke="#00ff00" stroke-width="1" fill="none"/>
        <path d="M8 7L8 13" stroke="#00ff00" stroke-width="1"/>
        <path d="M5 10L8 13L11 10" stroke="#00ff00" stroke-width="1" fill="none"/>
    </svg>`,

    // 닫기 아이콘
    close: `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
        <line x1="4" y1="4" x2="12" y2="12" stroke="#ff0000" stroke-width="2"/>
        <line x1="12" y1="4" x2="4" y2="12" stroke="#ff0000" stroke-width="2"/>
    </svg>`
};

// SVG를 인라인으로 삽입하는 헬퍼 함수
export function createSVGIcon(iconName, className = '') {
    const wrapper = document.createElement('span');
    wrapper.className = `svg-icon ${className}`;
    wrapper.innerHTML = SVGIcons[iconName] || '';
    wrapper.style.display = 'inline-block';
    wrapper.style.verticalAlign = 'middle';
    wrapper.style.marginRight = '4px';
    return wrapper;
}
