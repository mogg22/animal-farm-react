import styled, { keyframes } from 'styled-components';
import LogoImg from '@assets/main/logo.svg';
import Field1Img from '@assets/main/field1.png';
import Field3Img from '@assets/main/field3.png';
import WindwingImg from '@assets/main/windwing.svg';
import WindbodyImg from '@assets/main/windbody.svg';
import BoardImg from '@assets/main/board.svg';
import CircleImg from '@assets/main/circle.svg';

const spin = keyframes`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(-360deg);
  }
`

export const Main = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
`

export const Logo = styled.div`
  width: 353.93px;
  height: 125px;
  background-image: url(${LogoImg});
  background-size: cover;
  background-repeat: no-repeat;
  background-position: center;
  /* position: sticky; */
  /* top: 62px; */
  margin-top: 70px;
  /* opacity: ${(props) => props.opacity || 0}; */
`

export const FieldWrapper = styled.div``

export const Field = styled.div`
  width: 100vw;
  padding-top: calc(200 / 393 * 100%);
  background-image: url(${Field3Img});
  background-size: cover;
  background-repeat: no-repeat;
  background-position: center;
  position: sticky;
  z-index: 1;
  top: calc(100vh - (100vw * (200 / 393)));

  @media (hover: hover) and (pointer: fine), screen and (min-width: 768px) {
    width: 393px;
    top: calc(100vh - 199px);
    @media (min-height: 852px) {
      top: calc(852px - 199px);
    }
  }
`

export const Wind = styled.div`
  width: 192px;
  height: 170px;
  position: sticky;
  top: calc(100vh - 380px);
  opacity: ${(props) => props.opacity || 0};
  @media (hover: hover) and (pointer: fine), screen and (min-width: 768px) {
    top: calc(100vh - 380px);
    @media (min-height: 852px) {
      top: 470px;
    }
  }
`

export const Windwing = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 192px;
  height: 170px;
  background-image: url(${WindwingImg});
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;
  animation: ${spin} 20s linear infinite;
`

export const Windbody = styled.div`
  position: absolute;
  top: 60px;
  left: 42px;
  width: 131px;
  height: 215px;
  background-image: url(${WindbodyImg});
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;
`

export const ViedoArea = styled.div`
  padding: 450px 0 300px;
`

export const Board = styled.div`
  width: 351px;
  height: 449px;
  background-image: url(${BoardImg});
  background-size: cover;
  background-repeat: no-repeat;
  margin: 20px auto;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 50px;
  margin-bottom: 180px;
`

export const Section = styled.div`
  display: flex;
  flex-direction: column;
  gap: 7px;
`

export const Back = styled.div`
  background-image: url(${CircleImg});
  background-size: fit;
  background-repeat: no-repeat;
  background-position: center;
  padding: 13px 0;
  margin-bottom: 17px;
`

export const Date = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-around;
  gap: 40px;
`

export const Menu = styled.div`
  max-width: 100%;
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  justify-content: center;
  margin-bottom: 250px;
`

export const Item = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  cursor: pointer;
  transition: transform 0.3s ease;
  position: relative;
  
  &:hover {
    transform: scale(1.05);
  }
`

export const Ground = styled.div`
  background-image: url(${Field1Img});
  background-size: cover;
  background-repeat: no-repeat;
  background-position: center;
  width: 100%;
  padding-top: calc(1470 / 393 * 100%);
`

export const Author = styled.div`
  width: 100%;
  background-color: #2F1711;
  display: flex;
  flex-direction: column;
  align-items: center;
`

export const CreditWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 40px 0;
`;

export const CreditItem = styled.div`
  display: flex;
  flex-direction: row;
  gap: 12px;
`;

export const RightItem = styled.div`
  display: flex;
  flex-direction: column;
`;

export const LeftItem = styled.div`
  min-width: 60px;
`;

export const Name = styled.div`
  display: flex;
  flex-direction: row;
`;
