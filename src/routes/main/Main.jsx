import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

import * as M from '@main/MainStyle';
import * as T from '@styles/TextStyle';

import Intro from '@assets/main/intro.svg';
import Cast from '@assets/main/cast.svg';
import Direct from '@assets/main/direct.svg';
import Drama from '@assets/main/drama.svg';
import Design from '@assets/main/design.svg';
import Archive from '@assets/main/archive.svg';
import dummy from "@data/credits.json";

export default function Home({ scrollTop }) {
  const [opacity, setOpacity] = useState(1);
  const videoRef = useRef(null);

  const renderCredits = (credits) => {
    return credits.map((credit, index) => {
      const names = credit.names || [credit];
      return (
        <M.CreditItem key={index}>
          <M.LeftItem>
            <T.CreditText>{credit.role}</T.CreditText>
          </M.LeftItem>
          <M.RightItem>
            {names.map((person, personIndex) => (
              <M.Name key={`${index}-${personIndex}`}>
                <T.CreditText>{person.name || '이름 없음'}</T.CreditText>
                <T.CreditText>{person.detail ? `(${person.detail})` : ''}</T.CreditText>
              </M.Name>
            ))}
          </M.RightItem>
        </M.CreditItem>
      );
    });
  };

  useEffect(() => {
    const maxScroll = 350;
    const newOpacity = 1 - Math.min(scrollTop / maxScroll, 1);
    setOpacity(newOpacity);
  }, [scrollTop]);

  useEffect(() => {
    if (!videoRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            videoRef.current.play().catch((e) => console.error(e));
          } else {
            videoRef.current.pause();
          }
        });
      },
      {
        threshold: 0.1,
      }
    );

    observer.observe(videoRef.current);

    return () => {
      if (videoRef.current) observer.unobserve(videoRef.current);
    };
  }, []);

  return (

      <M.Main>
        <M.Logo style={{ opacity }} />
        <M.Wind style={{ opacity }}>
          <M.Windwing />
          <M.Windbody />
        </M.Wind>
        <M.FieldWrapper>
          <M.Field />
          <M.ViedoArea>
            <T.Title>동물농장 teaser_</T.Title>
            <video
              ref={videoRef}
              muted
              playsInline
              preload="auto"
              onClick={() => {
                if (videoRef.current) {
                  videoRef.current.muted = !videoRef.current.muted;
                }
              }}
              className="absolute top-0 left-0 w-full h-full object-cover z-[-1] pointer-events-none"
              style={{
                objectFit: 'cover',
                width: '100%',
                height: '100%',
                marginTop: '17px',
                cursor: 'pointer',
                pointerEvents: 'auto',
              }}
            >
              <source src="https://4pzqtrnys04q2xcg.public.blob.vercel-storage.com/sample-video-2YF4GElfdmJ4nQwHepf14xgcLT3s7w.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </M.ViedoArea>
          <M.Board>
            <M.Section>
              <M.Back><T.Title>공연 장소</T.Title></M.Back>
              <T.Text>한국예술종합학교 연극원 실험무대</T.Text>
              <T.Text3>서울 성북구 화랑로32길 146-37, B1</T.Text3>
            </M.Section>
            <M.Section>
              <M.Back><T.Title>공연 일시</T.Title></M.Back>
              <M.Date><T.Text>1회차</T.Text><T.Text>5/1 목 7:30</T.Text></M.Date>
              <M.Date><T.Text>2회차</T.Text><T.Text>5/2 금 7:30</T.Text></M.Date>
              <M.Date><T.Text>3회차</T.Text><T.Text>5/3 토 3:00</T.Text></M.Date>
              <M.Date><T.Text>4회차</T.Text><T.Text>5/3 토 7:30</T.Text></M.Date>
            </M.Section>
          </M.Board>
          <M.Menu>
            <Link to="/intro">
              <M.Item style={{ paddingLeft: '180px' }}>
                <img src={Intro} alt="공연 소개" width={157} height={132} />
              </M.Item>
            </Link>
            <Link to="/cast">
              <M.Item style={{ paddingRight: '180px' }}>
                <img src={Cast} alt="출연진 소개" width={152} height={176} />
              </M.Item>
            </Link>
            <Link to="/director">
              <M.Item style={{ paddingLeft: '148px' }}>
                <img src={Direct} alt="연출의 말" width={210} height={192} />
              </M.Item>
            </Link>
            <Link to="/dramaturg">
              <M.Item style={{ paddingRight: '160px' }}>
                <img src={Drama} alt="드라마터그의 말" width={197} height={269} />
              </M.Item>
            </Link>
            <Link to="/sketch">
              <M.Item style={{ paddingLeft: '140px' }}>
                <img src={Design} alt="디자인 스케치" width={198} height={158} />
              </M.Item>
            </Link>
            <Link to="/archive">
              <M.Item style={{ paddingTop: '40px' }}>
                <img src={Archive} alt="작업 아카이빙" width={250} height={157} />
              </M.Item>
            </Link>
          </M.Menu>
        </M.FieldWrapper>
        <M.Ground />
        <M.Author>
          <T.Title>만든 사람들</T.Title>
          <M.CreditWrapper>
            {renderCredits(dummy.credits)}
          </M.CreditWrapper>
        </M.Author>
      </M.Main>

  );
}
