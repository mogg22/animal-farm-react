import { useState, useRef, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import App from '@/App';
import * as C from '@styles/CommonStyle';
import FloatButton from '@assets/main/float.svg';

export default function PhoneWrapper() {
  const phoneRef = useRef(null);
  const [scrollTop, setScrollTop] = useState(0);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (phoneRef.current) {
        setScrollTop(phoneRef.current.scrollTop);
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
      phoneRef.current.scrollTop = 0;
    }
  }, [location.pathname]);

  const scrollToTop = () => {
    if (phoneRef.current) {
      phoneRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const shouldShowFloatButton = ['/','/cast', '/dramaturg', '/sketch'].includes(location.pathname);

  const phoneBackgroundStyle = scrollTop >= 3500 ? { backgroundColor: '#2F1711' } : { backgroundImage: 'url(@assets/common/background.svg)', backgroundSize: 'cover' };
  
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
