// 게임 상태 관리
class GameState {
    constructor() {
        this.currentChapter = 0;
        this.stats = {
            // 생존 능력
            resource_management: 50,
            crisis_response: 50,
            adaptation_speed: 50,
            information_processing: 50,
            // AI 적응력
            pattern_recognition: 50,
            system_trust: 50,
            data_dependency: 50,
            automation_acceptance: 50,
            logic_preference: 50,
            // 인간성 지표
            empathy_level: 50,
            moral_flexibility: 50,
            emotional_stability: 50,
            curiosity_drive: 50,
            information_processing: 50
        };
        this.resources = 100; // 생존 포인트 (초기 100에서 시작)
        this.collectedTerms = new Set();
        this.choiceHistory = [];
        this.metadata = {
            startTime: Date.now(),
            decisionTimes: [],
            totalPlayTime: 0
        };
    }

    // 능력치 변경
    updateStats(statChanges) {
        statChanges.forEach(change => {
            if (change.stat === 'resources') {
                this.updateResources(change.value);
            } else if (this.stats.hasOwnProperty(change.stat)) {
                this.stats[change.stat] = Math.max(0, Math.min(100,
                    this.stats[change.stat] + change.value
                ));
            }
        });
    }

    // 자원 변경
    updateResources(amount) {
        this.resources = Math.max(0, this.resources + amount);
    }

    // 선택 기록
    recordChoice(chapterId, choiceId, decisionTime) {
        this.choiceHistory.push({
            chapter: chapterId,
            choice: choiceId,
            timestamp: Date.now(),
            decisionTime: decisionTime
        });
        this.metadata.decisionTimes.push(decisionTime);
    }

    // 용어 수집
    collectTerm(termId) {
        this.collectedTerms.add(termId);
    }

    // 세이브
    save() {
        const saveData = {
            currentChapter: this.currentChapter,
            stats: this.stats,
            resources: this.resources,
            collectedTerms: Array.from(this.collectedTerms),
            choiceHistory: this.choiceHistory,
            metadata: this.metadata
        };
        localStorage.setItem('homodeus_save', JSON.stringify(saveData));
    }

    // 로드
    load() {
        const saveData = localStorage.getItem('homodeus_save');
        if (saveData) {
            const data = JSON.parse(saveData);
            this.currentChapter = data.currentChapter;
            this.stats = data.stats;
            this.resources = data.resources;
            this.collectedTerms = new Set(data.collectedTerms);
            this.choiceHistory = data.choiceHistory;
            this.metadata = data.metadata;
            return true;
        }
        return false;
    }

    // 엔딩 조건 체크
    getEndingType() {
        if (this.stats.humanity_index > 70) return 'human';
        if (this.stats.system_trust > 70) return 'ai';
        if (this.stats.pattern_recognition > 80) return 'loop';
        return 'balance';
    }
}

export default GameState;
