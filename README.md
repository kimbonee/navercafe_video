# 네이버 카페 영상 추출 도우미

<div align="center">
  <h3>🎥 네이버 카페에서 영상 다운로드 주소를 쉽게 추출하는 웹 도구</h3>
  <p>개발자 도구에서 복사한 JSON 데이터로 영상 URL을 빠르게 찾아보세요!</p>
</div>

## ✨ 기능

- 네이버 카페 영상 JSON 데이터에서 다운로드 URL 자동 추출
- 직관적인 사용자 인터페이스
- 실시간 오류 검증 및 피드백
- 반응형 디자인 (모바일/데스크톱 지원)

## 🚀 온라인 사용

[**지금 사용해보기**](https://yourusername.github.io/naver-cafe-video-extractor/)

## 📖 사용 방법

1. 네이버 카페에서 영상이 있는 게시글을 열어주세요
2. `F12`를 눌러 개발자 도구를 열고 `Network` 탭으로 이동
3. 영상을 재생하고 `XHR` 또는 `Fetch` 요청을 찾아주세요
4. 요청을 클릭하고 `Response` 탭에서 JSON 데이터를 복사
5. 이 도구에 JSON 데이터를 붙여넣고 "추출하기" 버튼을 클릭
6. 추출된 영상 URL들을 복사하여 다운로드하세요

## 🛠️ 로컬에서 실행하기

**필요 조건:** Node.js 16+

1. 저장소 클론:
   ```bash
   git clone https://github.com/yourusername/naver-cafe-video-extractor.git
   cd naver-cafe-video-extractor
   ```

2. 의존성 설치:
   ```bash
   npm install
   ```

3. 개발 서버 실행:
   ```bash
   npm run dev
   ```

4. 브라우저에서 `http://localhost:5173` 접속

## 📦 빌드 및 배포

```bash
# 프로덕션 빌드
npm run build

# GitHub Pages에 배포
npm run deploy
```

## ⚠️ 주의사항

- 이 도구는 교육 목적으로만 사용되어야 합니다
- 저작권이 있는 콘텐츠의 무단 다운로드는 금지됩니다
- 네이버 카페의 이용약관을 준수해주세요

## 📄 라이선스

MIT License - 자유롭게 사용하되, 책임은 사용자에게 있습니다.

## 🤝 기여하기

버그 리포트나 기능 제안은 언제든 환영합니다!

---

<div align="center">
  <p>Made with ❤️ for the community</p>
</div>
