import * as S from '@sketch/MainStyle';
import * as T from '@styles/TextStyle';
import React, { useEffect, useState } from 'react';
import dummy from "@data/sketch.json";

const SketchPage = () => {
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
          <T.Subtitle>{item.title}</T.Subtitle>
          <S.ImageScrollContainer>
            {item.images.map((img, imgIdx) => (
              <S.ImageWrapper key={imgIdx}>
                <img
                  src={img}
                  alt={`${item.title} 이미지 ${imgIdx + 1}`}
                  style={{ height: '191px', width: 'auto', objectFit: 'contain' }}
                  sizes="(max-width: 768px) 100vw, 300px"
                  width={300}
                  height={191}
                />
              </S.ImageWrapper>
            ))}
          </S.ImageScrollContainer>
          {item.content.length > 0 && (
            <S.ContentWrapper>
              {item.content.map((text, textIdx) => (
                <T.Content key={textIdx}>{text}</T.Content>
              ))}
            </S.ContentWrapper>
          )}
          <T.Author style={{ marginTop: '15px' }}>{item.author}</T.Author>
        </S.ItemWrapper>
      ))}
    </S.Sketch>
  );
};

export default SketchPage;
