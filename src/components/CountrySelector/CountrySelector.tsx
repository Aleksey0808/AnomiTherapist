import React, { useState } from 'react';
import { View, StyleSheet, Text, TouchableOpacity, TouchableWithoutFeedback, Modal, FlatList, Image } from 'react-native';
import {countries} from '../../helpers/countries';
import {getFlagSource} from '../../helpers/getFlagSource';
import { useTranslation } from "react-i18next";
import { colors } from '../../utils/colors';

interface Country {
  name: string;
  code: string;
}

interface CountrySelectorProps {
  onSelectCountry: (country: Country) => void;
}

export const CountrySelector: React.FC<CountrySelectorProps> = ({ onSelectCountry }) => {
  const [selectedCountry, setSelectedCountry] = useState<Country>(countries[44]); 
  const [modalVisible, setModalVisible] = useState(false);
  const { t } = useTranslation();

  const handleCountryChange = (country: Country) => {
    if (country) {
      onSelectCountry(country); 
    } else {
      console.error('Error: Country is undefined');
    }
    setSelectedCountry(country);
    setModalVisible(false);
    onSelectCountry(country);
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => setModalVisible(true)} style={styles.countrySelector}>
        <Image source={getFlagSource(selectedCountry.code)} style={styles.flag} />
        <Text style={styles.countryName}>{selectedCountry.name}</Text>
      </TouchableOpacity>

      <Modal visible={modalVisible} animationType="slide" transparent={true}>
      <TouchableWithoutFeedback onPress={() => setModalVisible(false)}>
         <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <FlatList
              data={countries}
              keyExtractor={(item) => item.code}
              renderItem={({ item }) => (
                <TouchableOpacity onPress={() => handleCountryChange(item)} style={styles.countryItem}>
                  <Image source={getFlagSource(item.code)} style={styles.flag} />
                  <Text style={styles.countryText}>{item.name}</Text>
                </TouchableOpacity>
              )}
            />
            <TouchableOpacity onPress={() => setModalVisible(false)} style={styles.closeButton}>
              <Text style={styles.closeButtonText}>{t("close")}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </TouchableWithoutFeedback>
       
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    borderColor: '#ddd',
    borderWidth: 1,
    borderRadius: 15  ,
  },
  countrySelector: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  flag: {
    width: 20,
    height: 15,
    marginRight: 5,
  },
  countryName: {
    fontSize: 16,
    color: '#007BFF',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    backgroundColor: '#fff',
    margin: 20,
    borderRadius: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    maxHeight: 600,
  },
  countryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  countryText: {
    fontSize: 16,
    marginLeft: 10,
    color: colors.grayScale.gray800
  },
  closeButton: {
    marginTop: 10,
    padding: 10,
    backgroundColor: '#007BFF',
    borderRadius: 100,
    alignItems: 'center',
  },
  closeButtonText: {
    color: '#fff',
    fontSize: 16,
  },
});
