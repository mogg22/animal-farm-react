import { useState, useRef, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import App from '@/App';
import * as C from '@styles/CommonStyle';
import FloatButton from '@assets/main/float.svg';
import Bg from '@assets/common/background.svg';

export default function PhoneWrapper() {
  const navigate = useNavigate();
  const phoneRef = useRef(null);
  const [scrollTop, setScrollTop] = useState(0);
  const location = useLocation();
  const [phoneBackgroundStyle, setPhoneBackgroundStyle] = useState({
    backgroundImage: `url(${Bg})`,
    backgroundSize: 'cover',
  });

  useEffect(() => {
    const handleScroll = () => {
      if (phoneRef.current) {
        const newScrollTop = phoneRef.current.scrollTop;
        setScrollTop(newScrollTop);

        if (newScrollTop >= 3500) {
          setPhoneBackgroundStyle({ backgroundColor: '#2F1711' });
        } else {
          setPhoneBackgroundStyle({
            backgroundImage: `url(${Bg})`,
            backgroundSize: 'cover',
          });
        }
      }
    };

    const phoneElement = phoneRef.current;
    if (phoneElement) {
      phoneElement.addEventListener('scroll', handleScroll);
    }
    return () => {
      if (phoneElement) {
        phoneElement.removeEventListener('scroll', handleScroll);
      }
    };
  }, []);

  useEffect(() => {
    if (phoneRef.current) {
      if (location.state && typeof location.state.scrollTop === 'number') {
        phoneRef.current.scrollTo({ top: location.state.scrollTop });
        navigate(location.pathname, { replace: true });
      } else {
        phoneRef.current.scrollTop = 0;
      }
    }
  }, [location.pathname]);

  const scrollToTop = () => {
    if (phoneRef.current) {
      phoneRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const shouldShowFloatButton = ['/','/cast', '/dramaturg', '/sketch'].includes(location.pathname);

  return (
    <C.Phone ref={phoneRef} style={phoneBackgroundStyle}>
      <App scrollTop={scrollTop} />
      {shouldShowFloatButton && (
        <C.Float onClick={scrollToTop}>
          <img src={FloatButton} alt="Top" width={60} height={60} />
        </C.Float>
      )}
    </C.Phone>
  );
}
