
import React, { useState } from 'react';

interface ResultsProps {
  urls: string[];
}

const Results: React.FC<ResultsProps> = ({ urls }) => {
    const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

    const handleCopy = (url: string, index: number) => {
        navigator.clipboard.writeText(url);
        setCopiedIndex(index);
        setTimeout(() => setCopiedIndex(null), 2000);
    };

  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6">
      <h2 className="text-2xl font-bold text-white mb-4">추출된 영상 주소 ({urls.length}개)</h2>
      <ul className="space-y-3">
        {urls.map((url, index) => (
          <li key={index} className="bg-slate-900 p-3 rounded-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 break-all">
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-400 hover:text-cyan-300 hover:underline transition-colors flex-1 text-sm"
            >
              {url}
            </a>
            <div className="flex-shrink-0 flex items-center gap-2 self-end sm:self-center">
                <button 
                    onClick={() => handleCopy(url, index)}
                    className="bg-slate-700 hover:bg-slate-600 text-slate-300 px-3 py-1 text-xs font-semibold rounded-md transition-colors"
                >
                    {copiedIndex === index ? '복사됨!' : '복사'}
                </button>
                <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-cyan-700 hover:bg-cyan-600 text-white px-3 py-1 text-xs font-semibold rounded-md transition-colors"
                >
                    새 탭에서 열기
                </a>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Results;
