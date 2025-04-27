import styled from 'styled-components';
import Bg from '@assets/common/background.svg';

export const Page = styled.div`
  @media (min-width: 768px), (hover: hover) and (pointer: fine) {
    width: 100vw;
    height: 100svh;
    box-sizing: border-box;
    padding: 100px 86px;
    background-image: url(${Bg});
    background-size : cover;
    overflow-y: hidden;
    overflow-x: hidden;

    display: flex;
    justify-content: center;
    align-items: center;

    -webkit-overflow-scrolling: auto;

    @media (min-width: 1300px) {
      /* justify-content: space-between; */
    }
  }
`;

export const LeftContainer = styled.div`
  display: flex;
  width: 280px;
  height: 100%;
  align-items: flex-start;

  @media (max-width: 1300px) {
    display: none;
  }
`;

export const RightContainer = styled.div`
  display: flex;
  width: 280px;
  height: 100%;
  align-items: flex-end;
  @media (max-width: 1300px) {
    display: none;
  }
`;

export const Phone = styled.div`
  overflow-y: scroll;
  -ms-overflow-style: none;
  scrollbar-width: none;

  &::-webkit-scrollbar {
    display: none;
  }
  height: 100svh;
  /* background-image: url(${Bg}); */
  background-size : cover;

  -webkit-overflow-scrolling: auto;

  @media (min-width: 768px), (hover: hover) and (pointer: fine) {
    width: 393px;

    @media (min-height: 852px) {
      height: 852px;
      border: 12px solid #000;
      border-radius: 24px;
      box-shadow: 0 0 40px 0 rgba(0, 0, 0, 0.25);
    }
  }
`;

export const Background = styled.div`
  background-image: url(${Bg});
  background-size : cover;
  height: 100svh;

  @media (min-width: 768px), (hover: hover) and (pointer: fine) {
    width: 393px;

    @media (min-height: 852px) {
      height: 852px;
    }
  }
`;

export const Area = styled.div`
  min-height: 100%;
  max-height: 100vh;
  overflow-y: scroll;
  &::-webkit-scrollbar {
    display: none;
  }
  @media (hover: hover) and (pointer: fine), screen and (min-width: 768px) {
    width: 393px;
    margin: 0 auto;
  }
`;

export const Float = styled.div`
  position: fixed;
  bottom: 7px;
  right: 15px;
  cursor: pointer;
  z-index: 999;
`;
