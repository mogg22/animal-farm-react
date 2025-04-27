import { Routes, Route, Outlet, useLocation } from 'react-router-dom';
import GlobalStyle from '@styles/GlobalStyle';
import * as C from '@styles/CommonStyle.js';
import Error from '@routes/Error';
import Main from '@main/Main';
import Intro from '@intro/Main';
import Cast from '@cast/Main';
import Director from '@director/Main';
import Dramaturg from '@dramaturg/Main';
import Sketch from '@sketch/Main';
import Archive from '@archive/Main';
import Header from '@components/Header';
import Footer from '@components/Footer';

const Layout = () => {
  const location = useLocation();

  const titles = {
    '/intro': '공연 소개',
    '/cast': '출연진 소개',
    '/director': '감독의 말',
    '/dramaturg': '드라마터그의 말',
    '/sketch': '디자인 스케치',
    '/archive': '작업 아카이빙',
  };

  const currentPath = location.pathname;
  const title = titles[currentPath];
  const shouldRenderHeader = !!title;
  const shouldRenderFooter = currentPath !== '/' && currentPath !== '/*' && currentPath !== '/archive'; 

  return (
    <>
      {shouldRenderHeader && <Header title={title} />}
      <Outlet />
      {shouldRenderFooter && <Footer />}
    </>
  );
};

function App({ scrollTop }) {
  return (
    <>
      <GlobalStyle />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Main scrollTop={scrollTop} />} />
          <Route path="/intro" element={<Intro />} />
          <Route path="/cast" element={<Cast />} />
          <Route path="/director" element={<Director />} />
          <Route path="/dramaturg" element={<Dramaturg />} />
          <Route path="/sketch" element={<Sketch />} />
          <Route path="/archive" element={<Archive />} />
          <Route path="/*" element={<Error />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
