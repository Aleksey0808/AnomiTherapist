import {useEffect} from 'react';
import {Image, View} from 'react-native';
import styles from './PreviewScreen.styles';
import {BarIndicator} from 'react-native-indicators';
import Logo from '../../../../assets/images/logo3x.png';

const PreviewScreen = ({navigation}) => {
  useEffect(() => {
    setTimeout(() => {
      navigation.navigate('Welcome');
    }, 2000);
  }, [navigation]);

  return (
    <View style={styles.container}>
      <Image source={Logo} style={styles.img} />
      <BarIndicator color="#1CA9F9" count={6} />
    </View>
  );
};

export default PreviewScreen;
