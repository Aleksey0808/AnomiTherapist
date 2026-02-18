import React from 'react';
import { StyleSheet, View, ViewProps } from 'react-native';

import { generateStyles } from './box.styles';
import { IStylesProps } from './box.types';

const styles = StyleSheet.create({
  fullWidth: {
    width: '100%',
  },
});

const BoxComponent: React.FC<ViewProps & Partial<IStylesProps>> = ({
  ...props
}) => {

  return (
    <View
      style={[
        // @ts-ignore
        ...generateStyles(props),
        props.fullWidth && styles.fullWidth,
        props.style,
      ]}>
      {props.children}
    </View>
  );
};

export const Box = React.memo(BoxComponent);
