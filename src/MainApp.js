import {useSelector} from 'react-redux';
import {NavigationContainer} from '@react-navigation/native';
import useRoute from './navigation/router';
import {selectIsLogin} from './redux/auth/selectors';
import BootSplash from 'react-native-bootsplash';
import React, {useEffect} from 'react'


const MainApp = () => {
  const isAuth = useSelector(selectIsLogin);
  const routing = useRoute(isAuth);
  useEffect(() => {
    BootSplash.hide({ fade: true });
  }, []);

  return <NavigationContainer>{routing}</NavigationContainer>;
};

export default MainApp;