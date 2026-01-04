// 나레이션 시스템

class NarrationSystem {
    constructor() {
        this.panel = null;
        this.textElement = null;
        this.currentText = '';
        this.displayedText = '';
        this.isTyping = false;
        this.typingSpeed = 50; // ms per character
        this.typingInterval = null;
        this.onComplete = null;
        this.clickToSkip = true;
    }

    // 나레이션 패널 생성
    createPanel() {
        this.panel = document.createElement('div');
        this.panel.className = 'narration-panel';
        this.panel.id = 'narration-panel';

        this.panel.innerHTML = `
            <div class="narration-header">
                <div class="narration-indicator">
                    <span class="pulse-dot"></span>
                    <span class="narration-label">SYSTEM NARRATION</span>
                </div>
                <div class="loading-spinner-container" id="narration-loading" style="display: none;">
                    <div class="circular-spinner"></div>
                </div>
            </div>
            <div class="narration-content" id="narration-content">
                <p class="narration-text" id="narration-text"></p>
                <span class="narration-cursor" id="narration-cursor">▌</span>
            </div>
            <div class="narration-hint" id="narration-hint">
                클릭하여 계속...
            </div>
        `;

        document.body.appendChild(this.panel);
        this.textElement = document.getElementById('narration-text');

        // 클릭 이벤트
        this.panel.addEventListener('click', () => this.handleClick());

        return this.panel;
    }

    // 나레이션 표시
    async showNarration(text, onComplete = null) {
        this.currentText = text;
        this.displayedText = '';
        this.onComplete = onComplete;
        this.isTyping = true;

        // 로딩 스피너 표시
        const loadingEl = document.getElementById('narration-loading');
        if (loadingEl) loadingEl.style.display = 'block';

        // 힌트 숨기기
        const hint = document.getElementById('narration-hint');
        if (hint) hint.style.opacity = '0';

        // 커서 표시
        const cursor = document.getElementById('narration-cursor');
        if (cursor) cursor.style.display = 'inline';

        // 타이핑 시작
        await this.typeText();
    }

    // 타이핑 효과
    typeText() {
        return new Promise((resolve) => {
            let index = 0;

            this.typingInterval = setInterval(() => {
                if (index < this.currentText.length) {
                    this.displayedText += this.currentText[index];
                    this.textElement.textContent = this.displayedText;
                    index++;
                } else {
                    this.completeTyping();
                    resolve();
                }
            }, this.typingSpeed);
        });
    }

    // 타이핑 완료
    completeTyping() {
        if (this.typingInterval) {
            clearInterval(this.typingInterval);
            this.typingInterval = null;
        }

        this.isTyping = false;
        this.displayedText = this.currentText;
        this.textElement.textContent = this.displayedText;

        // 커서 숨기기
        const cursor = document.getElementById('narration-cursor');
        if (cursor) cursor.style.display = 'none';

        // 로딩 스피너 숨김
        const loadingEl = document.getElementById('narration-loading');
        if (loadingEl) loadingEl.style.display = 'none';

        // 힌트 표시
        const hint = document.getElementById('narration-hint');
        if (hint) hint.style.opacity = '1';
    }

    // 클릭 처리
    handleClick() {
        if (this.isTyping) {
            // 타이핑 중이면 즉시 완료
            this.completeTyping();
        } else if (this.onComplete) {
            // 완료 상태이고 콜백이 있을 때만 다음으로
            const callback = this.onComplete;
            this.onComplete = null; // 콜백 초기화하여 중복 호출 방지
            callback();
        }
    }

    // 패널 숨기기
    hide() {
        if (this.panel) {
            this.panel.style.display = 'none';
        }
    }

    // 패널 표시
    show() {
        if (this.panel) {
            this.panel.style.display = 'flex';
        }
    }

    // 초기화
    reset() {
        this.currentText = '';
        this.displayedText = '';
        this.isTyping = false;
        if (this.textElement) {
            this.textElement.textContent = '';
        }
        if (this.typingInterval) {
            clearInterval(this.typingInterval);
        }
    }
}

export default NarrationSystem;
