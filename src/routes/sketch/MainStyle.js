import styled from 'styled-components';

export const Sketch = styled.div`
  padding: 30px 0;
`;

export const ItemWrapper = styled.div`
  margin-bottom: 120px;
`;

export const ImageScrollContainer = styled.div`
  height: 198px;
  display: flex;
  gap: 9px;
  margin-top: 20px;
  padding: 0 15px;
  overflow-x: scroll;
  &::-webkit-scrollbar {
    display: none;
  }
`;

export const ImageWrapper = styled.div`
  height: 191px;
  width: auto;
  flex-shrink: 0;
`;

export const ContentWrapper = styled.div`
  margin-top: 20px;
`;

