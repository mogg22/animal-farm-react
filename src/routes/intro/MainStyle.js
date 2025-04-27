import styled from 'styled-components';
import BoradImg from '@assets/main/board.svg';
import MarkedImg from '@assets/intro/marked.svg';

export const Intro = styled.div`
  padding: 70px 0;
  min-height: calc(100vh - 313px);
  @media (min-width: 768px), (hover: hover) and (pointer: fine) {
    width: 393px;

    @media (min-height: 852px) {
      min-height: 679px;
    }
  }
`

export const Board = styled.div`
  width: 301px;
  height: 449px;
  background-image: url(${BoradImg});
  background-size: cover;
  background-repeat: no-repeat;
  margin: 0 auto;
  padding: 0 25px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
`

export const Content = styled.div`
  font-family: 'BMKkubulim';
  color: #FFF;
  text-align: justify;
  font-size: 15px;
  font-weight: 400;
  line-height: 22px;
  letter-spacing: 0.75px;
  margin-bottom: 26px;
`

export const Back = styled.div`
  background-image: url(${MarkedImg});
  background-size: fit;
  background-repeat: no-repeat;
  background-position: center;
  padding: 30px;
`
