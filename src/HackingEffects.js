// 해킹 효과 유틸리티

// 화면 노이즈 효과 추가
export function addScreenNoise() {
    // 노이즈 오버레이
    const noise = document.createElement('div');
    noise.className = 'screen-noise';
    noise.id = 'screen-noise';
    document.body.appendChild(noise);

    // 스캔라인
    const scanline = document.createElement('div');
    scanline.className = 'scanline';
    scanline.id = 'scanline';
    document.body.appendChild(scanline);
}

// 상태 표시등 해킹 상태로 변경
export function setStatusHacked() {
    const dot = document.getElementById('terminal-status-dot');
    if (dot) {
        dot.classList.remove('status-online');
        dot.classList.add('status-hacked');
    }
}

// 상태 표시등 정상 상태로 변경
export function setStatusOnline() {
    const dot = document.getElementById('terminal-status-dot');
    if (dot) {
        dot.classList.remove('status-hacked');
        dot.classList.add('status-online');
    }
}

// 해킹 효과 시작
export async function triggerHackingEffect(duration = 2000) {
    const noise = document.getElementById('screen-noise');
    const scanline = document.getElementById('scanline');
    const terminal = document.querySelector('.terminal');

    if (noise) noise.classList.add('active');
    if (scanline) scanline.classList.add('active');
    if (terminal) terminal.classList.add('glitching');

    // 지속 시간 후 효과 제거
    await new Promise(resolve => setTimeout(resolve, duration));

    if (noise) noise.classList.remove('active');
    if (scanline) scanline.classList.remove('active');
    if (terminal) terminal.classList.remove('glitching');
}

// X 메시지 표시 (해킹 효과 포함)
export async function showXMessage(message, container) {
    // 1. 해킹 효과 및 상태등 변경
    setStatusHacked();
    await triggerHackingEffect(1500);

    // 2. 버퍼링 표시
    const bufferDiv = document.createElement('div');
    bufferDiv.className = 'x-message';
    bufferDiv.innerHTML = `
        <div class="sender">??? [UNKNOWN SOURCE]</div>
        <div class="content">
            <span class="hacking-buffer">▌ DECRYPTING...</span>
        </div>
        <div class="hacking-progress">
            <div class="hacking-progress-bar" id="hack-progress"></div>
        </div>
    `;
    container.appendChild(bufferDiv);

    // 3. 진행 바 애니메이션
    const progressBar = document.getElementById('hack-progress');
    let progress = 0;
    const progressInterval = setInterval(() => {
        progress += 5;
        if (progressBar) {
            progressBar.style.width = progress + '%';
        }
        if (progress >= 100) {
            clearInterval(progressInterval);
        }
    }, 50);

    // 4. 버퍼링 대기
    await new Promise(resolve => setTimeout(resolve, 1000));

    // 5. 실제 메시지 타이핑
    bufferDiv.innerHTML = `
        <div class="sender">X [ENCRYPTED CHANNEL]</div>
        <div class="content" id="x-message-content"></div>
    `;

    const contentDiv = document.getElementById('x-message-content');
    await typeTextWithGlitch(contentDiv, message, 40);

    // 6. 스크롤
    container.scrollTop = container.scrollHeight;
}

// 글리치 효과와 함께 타이핑
async function typeTextWithGlitch(element, text, speed = 40) {
    const cursor = document.createElement('span');
    cursor.className = 'typing-cursor';
    element.appendChild(cursor);

    for (let i = 0; i < text.length; i++) {
        // 랜덤하게 글리치 효과
        if (Math.random() < 0.1) {
            await triggerHackingEffect(200);
        }

        const char = text[i];
        const span = document.createElement('span');
        span.textContent = char;

        // 랜덤하게 글리치 텍스트
        if (Math.random() < 0.05) {
            span.className = 'glitch-text';
            span.setAttribute('data-text', char);
        }

        element.insertBefore(span, cursor);
        element.scrollTop = element.scrollHeight;

        await new Promise(resolve => setTimeout(resolve, speed));
    }

    cursor.remove();
}

// X 응답 메시지 (선택지 결과에서)
export async function showXResponse(message, container) {
    // 상태등 해킹 상태로 변경
    setStatusHacked();

    const responseDiv = document.createElement('div');
    responseDiv.className = 'x-message';
    responseDiv.style.marginTop = '15px';
    responseDiv.innerHTML = `
        <div class="sender">X [ENCRYPTED CHANNEL]</div>
        <div class="content" id="x-response-content"></div>
    `;

    container.appendChild(responseDiv);

    const contentDiv = document.getElementById('x-response-content');
    await typeTextWithGlitch(contentDiv, message, 30);

    container.scrollTop = container.scrollHeight;
}

export default {
    addScreenNoise,
    triggerHackingEffect,
    showXMessage,
    showXResponse
};
