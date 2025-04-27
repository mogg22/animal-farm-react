import * as S from '@sketch/MainStyle';
import * as T from '@styles/TextStyle';
import React, { useEffect, useState } from 'react';
import dummy from "@data/cast.json";

const CastPage = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    setData(dummy);
  }, []);

  if (data.length === 0) {
    return <h1>로딩 중...</h1>;
  }

  return (
    <S.Sketch>
      {data.map((item, index) => (
        <S.ItemWrapper key={index}>
          <T.Text2>{item.cast}</T.Text2>
          <S.ImageScrollContainer>
            {item.images.map((img, imgIdx) => (
              <S.ImageWrapper key={imgIdx}>
                <img
                  src={img}
                  alt={`${item.cast} 이미지 ${imgIdx + 1}`}
                  style={{ height: '191px', width: 'auto', objectFit: 'contain' }}
                  sizes="(max-width: 768px) 100vw, 300px"
                  width={300}
                  height={191}
                />
              </S.ImageWrapper>
            ))}
          </S.ImageScrollContainer>
        </S.ItemWrapper>
      ))}
    </S.Sketch>
  );
};

export default CastPage;
