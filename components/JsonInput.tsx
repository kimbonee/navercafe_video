
import React from 'react';

interface JsonInputProps {
  jsonInput: string;
  setJsonInput: (value: string) => void;
  onExtract: () => void;
  onClear: () => void;
}

const JsonInput: React.FC<JsonInputProps> = ({ jsonInput, setJsonInput, onExtract, onClear }) => {
  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6">
      <h2 className="text-2xl font-bold text-white mb-4">JSON 데이터 입력</h2>
      <textarea
        className="w-full h-48 p-3 bg-slate-900 border border-slate-600 rounded-md focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-colors text-slate-300 font-mono text-sm"
        placeholder="이곳에 복사한 JSON 데이터를 붙여넣으세요..."
        value={jsonInput}
        onChange={(e) => setJsonInput(e.target.value)}
      />
      <div className="mt-4 flex flex-col sm:flex-row gap-3">
        <button
          onClick={onExtract}
          className="w-full sm:w-auto flex-grow bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-3 px-6 rounded-lg transition-transform transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-cyan-500"
        >
          추출하기
        </button>
        <button
          onClick={onClear}
          className="w-full sm:w-auto bg-slate-700 hover:bg-slate-600 text-slate-300 font-bold py-3 px-6 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-slate-500"
        >
          지우기
        </button>
      </div>
    </div>
  );
};

export default JsonInput;
