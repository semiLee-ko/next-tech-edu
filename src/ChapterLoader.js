// 챕터 로더
class ChapterLoader {
    constructor() {
        this.chapters = null;
        this.newsEvents = null;
        this.terms = null;
        this.phase = null;
        this.phaseNumber = null;
        this.phaseTitle = null;
    }

    // 모든 데이터 로드
    async loadAllData() {
        try {
            const [phase1Data, newsData, termsData] = await Promise.all([
                import('./data/phase1_awakening.json'),
                import('./data/news_events.json'),
                import('./data/terms.json')
            ]);

            // Phase 데이터에서 챕터 추출
            this.chapters = phase1Data.default.chapters;
            this.newsEvents = newsData.default.events;
            this.terms = termsData.default.terms;
            this.phase = phase1Data.default.phase;
            this.phaseNumber = phase1Data.default.phase_number;
            this.phaseTitle = phase1Data.default.phase_title;

            console.log('✓ 데이터 로드 완료');
            console.log(`- 챕터: ${this.chapters.length}개`);
            console.log(`- 뉴스 이벤트: ${this.newsEvents.length}개`);
            console.log(`- 용어: ${this.terms.length}개`);

            return true;
        } catch (error) {
            console.error('데이터 로드 실패:', error);
            return false;
        }
    }

    // 특정 챕터 가져오기
    getChapter(chapterId) {
        return this.chapters.find(ch => ch.id === chapterId);
    }

    // 챕터 번호로 가져오기
    getChapterByNumber(number) {
        return this.chapters.find(ch => ch.number === number);
    }

    // 챕터의 뉴스 이벤트 가져오기
    getNewsEventsForChapter(chapterId) {
        return this.newsEvents.filter(event => event.chapter === chapterId);
    }

    // 랜덤 뉴스 이벤트 가져오기
    getRandomNewsEvent(chapterId) {
        const events = this.getNewsEventsForChapter(chapterId);
        if (events.length === 0) return null;
        return events[Math.floor(Math.random() * events.length)];
    }

    // 용어 가져오기
    getTerm(termId) {
        return this.terms.find(term => term.id === termId);
    }

    // 용어 이름으로 검색
    getTermByName(name) {
        return this.terms.find(term => term.name === name);
    }

    // 카테고리별 용어 가져오기
    getTermsByCategory(category) {
        return this.terms.filter(term => term.category === category);
    }

    // 수집된 용어 통계
    getCollectionStats(collectedTermIds) {
        const stats = {
            total: this.terms.length,
            collected: collectedTermIds.size,
            percentage: (collectedTermIds.size / this.terms.length) * 100,
            byCategory: {}
        };

        // 카테고리별 통계
        const categories = ['finance', 'space', 'biotech', 'ai', 'other'];
        categories.forEach(cat => {
            const categoryTerms = this.getTermsByCategory(cat);
            const collectedInCategory = categoryTerms.filter(term =>
                collectedTermIds.has(term.id)
            ).length;

            stats.byCategory[cat] = {
                total: categoryTerms.length,
                collected: collectedInCategory,
                percentage: (collectedInCategory / categoryTerms.length) * 100
            };
        });

        return stats;
    }
}

export default ChapterLoader;
