
import React, { useState, useCallback } from 'react';
import Instructions from './components/Instructions';
import JsonInput from './components/JsonInput';
import Results from './components/Results';
import Explanation from './components/Explanation';
import { NaverVideoApiResponse } from './types';

function App() {
  const [jsonInput, setJsonInput] = useState<string>('');
  const [extractedUrls, setExtractedUrls] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleExtract = useCallback(() => {
    setError(null);
    setExtractedUrls([]);

    if (!jsonInput.trim()) {
      setError('JSON 데이터를 붙여넣어 주세요.');
      return;
    }

    try {
      const parsedData: NaverVideoApiResponse = JSON.parse(jsonInput);
      
      if (parsedData && parsedData.videos && Array.isArray(parsedData.videos.list)) {
        const urls = parsedData.videos.list.map(video => video.source).filter(Boolean);
        if (urls.length > 0) {
          setExtractedUrls(urls);
        } else {
          setError('JSON 데이터에서 비디오 소스를 찾을 수 없습니다. 형식이 올바른지 확인해주세요.');
        }
      } else {
        setError('예상된 데이터 구조(videos.list)를 찾을 수 없습니다. 올바른 데이터를 복사했는지 확인해주세요.');
      }
    } catch (e) {
      setError('유효하지 않은 JSON 형식입니다. 데이터 전체를 올바르게 복사했는지 확인해주세요.');
    }
  }, [jsonInput]);
  
  const handleClear = useCallback(() => {
      setJsonInput('');
      setExtractedUrls([]);
      setError(null);
  }, []);

  return (
    <div className="min-h-screen bg-slate-900 font-sans p-4 sm:p-6 md:p-8">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl sm:text-5xl font-bold text-cyan-400 mb-2">
            네이버 카페 영상 추출 도우미
          </h1>
          <p className="text-lg text-slate-400">
            개발자 도구에서 복사한 데이터로 영상 다운로드 주소를 쉽게 찾아보세요.
          </p>
        </header>

        <main className="space-y-8">
          <Instructions />
          <JsonInput 
            jsonInput={jsonInput} 
            setJsonInput={setJsonInput}
            onExtract={handleExtract}
            onClear={handleClear}
          />
          {error && (
            <div className="bg-red-900/50 border border-red-500 text-red-300 px-4 py-3 rounded-lg text-center">
              <p className="font-semibold">오류!</p>
              <p>{error}</p>
            </div>
          )}
          {extractedUrls.length > 0 && <Results urls={extractedUrls} />}
          <Explanation />
        </main>
        
        <footer className="text-center mt-12 text-slate-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Naver Cafe Video Extractor. For educational purposes only.</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
