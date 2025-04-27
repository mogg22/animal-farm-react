import { createGlobalStyle } from 'styled-components';

const GlobalStyle = createGlobalStyle`
	@font-face {
    font-family: 'BMKkubulim';
    font-style: normal;
    font-display: swap;
    src: url('/fonts/BMKkubulim.woff2') format('woff2-variations');
  }

  @font-face {
    font-family: 'Inter';
    font-style: normal;
    font-display: swap;
    src: url('/fonts/Inter-VariableFont_opsz,wght.woff2') format('woff2-variations');
  }

  @font-face {
    font-family: 'NanumMyeongjo';
    font-style: normal;
    font-display: swap;
    src: url('/fonts/NanumMyeongjoBold.woff2') format('woff2-variations');
  }

  html, body {
    font-family: 'BMKkubulim', 'Inter';
    background-color: #fff;
    margin: 0;
    overflow-x: hidden;
    min-width: 100vw;
    min-height: 100vh;

    @supports (-webkit-touch-callout: none) {
      min-height: -webkit-fill-available;
    }
  }

  a {
    color: inherit;
    text-decoration: none;
  }

  button {
    font: inherit;
    border: none;
    background: none;
    cursor: pointer;
  }
`;

export default GlobalStyle;
