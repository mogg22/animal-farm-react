import * as I from '@intro/MainStyle';
import * as C from '@styles/CommonStyle';
import * as T from '@styles/TextStyle';
import React, { useEffect, useState } from 'react';
import dummy from "@data/intro.json";

const IntroPage = () => {
  const [data, setData] = useState(null);

  useEffect(() => {
    setData(dummy);
  }, []);

  if (!data) {
    return <h1>로딩 중...</h1>;
  }

  return (
    <I.Intro>
      <I.Board>
        <I.Back><T.Title>공연 소개</T.Title></I.Back>
        {Array.isArray(data.content)
          ? data.content.map((para, index) => (
              <I.Content key={index}>{para}</I.Content>
            ))
          : <I.Content>{data.content}</I.Content>}
      </I.Board>
    </I.Intro>
  );
};

export default IntroPage;
