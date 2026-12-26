# 월간 월드뉴스 노트

매일 뉴스 요약(`../YYYY-MM-DD.json`)을 잡지 형식으로 읽는 앱. 설치 없는 정적 파일이다.

- `index.html` 앱 · `stories.js` 편집 콘텐츠(커버 스토리, 이달의 기사, 특별판) · `verses.js` 성경 본문
- `kids.js` 쉬운 풀이(`kids.py`로 생성) · `photos.js` 관련 사진과 출처
- `news.js` 는 자동 생성: `python3 magazine/build.py`
- `stories.js` 는 `[날짜, 기사 번호]`로 뉴스를 가리키므로 지난 날짜 파일의 기사 순서를 바꾸지 않는다.
