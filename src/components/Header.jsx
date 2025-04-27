import { useNavigate } from 'react-router-dom';
import * as H from '@components/HeaderStyle';
import Back from '@assets/common/back.svg';

export default function Header({ title }) {
  const navigate = useNavigate();

  const handleBack = () => {
    navigate(-1);
  };

  return (
    <H.Header>
      <H.Icon src={Back} onClick={handleBack} />
      <H.Title>{title}</H.Title>
    </H.Header>
  );
}
