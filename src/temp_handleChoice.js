function handleChoice(choice, chapterId, startTime) {
    // 결정 시간 계산
    const decisionTime = Date.now() - startTime;

    // 게임 상태 업데이트
    gameState.updateStats(choice.stat_changes);
    gameState.recordChoice(chapterId, choice.id, decisionTime);

    // 챕터의 용어 자동 수집
    const chapter = chapterLoader.getChapter(chapterId);
    if (chapter && chapter.keywords) {
        chapter.keywords.forEach(keyword => {
            const term = chapterLoader.terms.find(t =>
                t.name.includes(keyword) || keyword.includes(t.name)
            );
            if (term && !gameState.collectedTerms.has(term.id)) {
                gameState.collectTerm(term.id);
                showTermCollectedNotification(term.name);
            }
        });
    }

    gameState.save();

    // UI 업데이트
    updateStatsDisplay(gameState.stats, gameState.resources);

    console.log('선택:', choice.text);
    console.log('능력치 변화:', choice.stat_changes);
    console.log('결정 시간:', decisionTime, 'ms');

    const content = document.getElementById('terminal-content');
    content.innerHTML = '';

    // 능력치 변화 텍스트
    const statChangesText = choice.stat_changes
        .map(sc => `${sc.stat}: ${sc.value > 0 ? '+' : ''}${sc.value}`)
        .join('\n');

    // 결과 텍스트에 용어 하이라이트 적용
    const highlightedResult = highlightTermsInText(choice.result, chapter.keywords);

    // 결과를 터미널에 표시
    const resultHTML = `
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
[선택 완료]

${highlightedResult}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
능력치 변화:
${statChangesText}

생존 포인트: ${gameState.resources}P
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    `.trim();

    // innerHTML로 설정하여 하이라이트된 용어가 클릭 가능하도록
    const resultDiv = document.createElement('div');
    resultDiv.innerHTML = resultHTML;
    content.appendChild(resultDiv);

    // 약간의 딜레이 후 다음 진행
    setTimeout(async () => {
        // X 응답이 있는 경우 터미널에 표시
        if (choice.has_x_response) {
            const xResponseMatch = choice.result.match(/X: "(.+?)"/);
            if (xResponseMatch) {
                const xMessage = xResponseMatch[1];
                await showXResponse(xMessage, content);
            }
        }

        // 다음 챕터 진행
        const nextChapter = gameState.currentChapter + 1;
        if (chapterLoader.getChapterByNumber(nextChapter)) {
            // 주인공의 생각을 나레이션으로
            narration.showNarration(
                "다음으로 넘어가야겠어...",
                () => {
                    setTimeout(() => {
                        startChapter(nextChapter);
                    }, 500);
                }
            );
        } else {
            narration.showNarration(
                "여기까지가 끝인가... 더 이상 진행할 수 없다.",
                () => { }
            );
        }
    }, 1000);
}
