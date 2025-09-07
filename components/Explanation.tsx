
import React from 'react';

const Explanation: React.FC = () => {
  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6">
      <h2 className="text-xl font-bold text-white mb-3">🤔 다른 서비스들은 왜 자동화를 못하나요?</h2>
      <p className="text-slate-400 leading-relaxed">
        좋은 질문입니다! 웹 브라우저는 보안상의 이유로 엄격한 '동일 출처 정책(Same-Origin Policy)'을 따릅니다.
        간단히 말해, 이 웹사이트(추출 도우미)가 사용자의 허가 없이 네이버 카페 웹사이트의 데이터를 직접 요청해서 가져올 수 없다는 뜻입니다.
        이는 악의적인 사이트가 사용자의 개인 정보를 훔쳐보는 것을 방지하는 중요한 보안 기능입니다.
      </p>
      <p className="text-slate-400 mt-3 leading-relaxed">
        따라서 이 도구는 네이버에 직접 접속하는 대신, 사용자가 '자신의 브라우저에서' 직접 얻은 데이터를 분석하는 방식으로 작동합니다.
        개발자 도구를 통해 데이터를 얻는 것은 사용자가 해당 페이지에 대한 접근 권한을 가지고 있음을 증명하는 것과 같기 때문에 안전하게 영상 주소를 추출할 수 있습니다.
      </p>
    </div>
  );
};

export default Explanation;
