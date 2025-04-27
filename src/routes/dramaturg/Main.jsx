import * as T from '@styles/TextStyle'; 
import * as S from '@dramaturg/MainStyle';
import React, { useEffect, useState } from 'react';
import dummy from "@data/dramaturg.json";

const DramaturgPage = () => {
  const [data, setData] = useState(null);

  useEffect(() => {
    setData(dummy);
  }, []);

  if (!data) {
    return <h1>로딩 중...</h1>;
  }

  return (
    <div style={{ padding: '55px 0' }}>
      <T.Container>
        {Array.isArray(data.content)
          ? data.content.map((para, index) => (
              <T.Content key={index}>{para}</T.Content>
            ))
          : <T.Content>{data.content}</T.Content>}
      </T.Container>
      <T.Author>{data.author}</T.Author>
    </div>
  );
};

export default DramaturgPage;
