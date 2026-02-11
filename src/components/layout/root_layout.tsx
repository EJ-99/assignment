import { Outlet, ScrollRestoration, useNavigation } from 'react-router-dom';
import Loading from '../Loading';
import MobileContainer from './mobile_container';

export default function RootLayout() {
  const navigation = useNavigation();

  const isLoading = navigation.state === 'loading';

  return (
    <MobileContainer>
      {isLoading && <Loading />}
      <Outlet />
      <ScrollRestoration />
    </MobileContainer>
  );
}
