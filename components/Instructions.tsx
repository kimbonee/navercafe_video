
import React from 'react';

const InstructionStep: React.FC<{ step: number; title: string; children: React.ReactNode }> = ({ step, title, children }) => (
  <li className="flex items-start space-x-4">
    <div className="flex-shrink-0 flex flex-col items-center">
      <span className="flex items-center justify-center w-8 h-8 rounded-full bg-cyan-500 text-slate-900 font-bold text-lg">
        {step}
      </span>
      {step < 5 && <div className="w-px h-12 bg-slate-700 mt-2"></div>}
    </div>
    <div>
      <h3 className="text-lg font-semibold text-cyan-300">{title}</h3>
      <p className="text-slate-400 mt-1">{children}</p>
    </div>
  </li>
);

const Instructions: React.FC = () => {
  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6 backdrop-blur-sm">
      <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
        사용 방법
      </h2>
      <ol className="relative">
        <InstructionStep step={1} title="영상 게시글 접속">
          추출하고 싶은 영상이 있는 네이버 카페 게시글 페이지를 엽니다.
        </InstructionStep>
        <InstructionStep step={2} title="개발자 도구 열기">
          키보드에서 <code className="bg-slate-700 text-cyan-300 px-1.5 py-0.5 rounded-md text-sm">F12</code> 키를 눌러 개발자 도구를 엽니다. (Mac: <code className="bg-slate-700 text-cyan-300 px-1.5 py-0.5 rounded-md text-sm">Cmd+Opt+I</code>)
        </InstructionStep>
        <InstructionStep step={3} title="Network 탭으로 이동 및 새로고침">
          개발자 도구 상단에서 'Network' 탭을 클릭한 후, 페이지를 새로고침(<code className="bg-slate-700 text-cyan-300 px-1.5 py-0.5 rounded-md text-sm">F5</code> 또는 <code className="bg-slate-700 text-cyan-300 px-1.5 py-0.5 rounded-md text-sm">Cmd+R</code>)합니다.
        </InstructionStep>
        <InstructionStep step={4} title="데이터 요청 필터링 및 복사">
          Network 탭의 필터(Filter) 입력창에 <code className="bg-slate-700 text-cyan-300 px-1.5 py-0.5 rounded-md text-sm">play/v2.0</code> 이라고 입력합니다. 나타난 항목을 클릭하고, 'Response' 탭의 내용 전체를 복사(<code className="bg-slate-700 text-cyan-300 px-1.5 py-0.5 rounded-md text-sm">Ctrl+A</code>, <code className="bg-slate-700 text-cyan-300 px-1.5 py-0.5 rounded-md text-sm">Ctrl+C</code>)합니다.
        </InstructionStep>
        <InstructionStep step={5} title="붙여넣기 및 추출">
          아래 입력창에 복사한 데이터를 붙여넣고 '추출하기' 버튼을 누릅니다.
        </InstructionStep>
      </ol>
    </div>
  );
};

export default Instructions;
