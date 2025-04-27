import { useNavigate, useLocation } from 'react-router-dom';
import * as H from '@components/HeaderStyle';
import Back from '@assets/common/back.svg';

export default function Header({ title }) {
  const navigate = useNavigate();
  const location = useLocation();

  const handleBack = () => {
    let scrollTop = 0;

    if (location.pathname === '/cast') {
      scrollTop = 2000;
    } else if (location.pathname === '/dramaturg') {
      scrollTop = 2400;
    } else if (location.pathname === '/sketch') {
      scrollTop = 2600;
    } else if (location.pathname === '/director') {
      scrollTop = 2200;
    } else if (location.pathname === '/archive') {
      scrollTop = 2700;
    } else if (location.pathname === '/intro') {
      scrollTop = 1900;
    }

    navigate('/', { state: { scrollTop } });
  };

  return (
    <H.Header>
      <H.Icon src={Back} onClick={handleBack} />
      <H.Title>{title}</H.Title>
    </H.Header>
  );
}
