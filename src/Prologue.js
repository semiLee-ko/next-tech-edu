// 프롤로그 시퀀스
async function showPrologue() {
    return new Promise(async (resolve) => {
        const { narration } = window.gameContext;

        // 검은 화면
        const app = document.getElementById('app');
        app.innerHTML = `
            <div class="prologue-screen">
                <div class="prologue-content" id="prologue-content"></div>
            </div>
        `;

        const content = document.getElementById('prologue-content');

        // 나레이션 패널 생성
        narration.createPanel();

        // 프롤로그 나레이션들 (주인공의 독백/생각만)
        const narrations = [
            "...의식이 돌아온다.",
            "차가운 금속 침대. 희미한 조명. 어디선가 들려오는 기계음.",
            "기억이 없다. 여기가 어디지? 나는 누구지?",
            "벽면에 붙은 낡은 모니터가 깜빡인다.",
            "손을 뻗어 모니터를 건드려본다..."
        ];

        let currentIndex = 0;

        const showNext = () => {
            if (currentIndex < narrations.length) {
                narration.showNarration(narrations[currentIndex], () => {
                    currentIndex++;
                    setTimeout(showNext, 300);
                });
            } else {
                // 프롤로그 종료
                setTimeout(() => {
                    narration.hide();
                    resolve();
                }, 1000);
            }
        };

        // 첫 나레이션 시작 전 대기
        setTimeout(showNext, 1000);
    });
}

export { showPrologue };
