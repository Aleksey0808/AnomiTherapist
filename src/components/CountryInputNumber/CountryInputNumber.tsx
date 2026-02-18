import React, { useState } from 'react';
import { View, TextInput, StyleSheet, Text, TouchableOpacity, TouchableWithoutFeedback, Modal, FlatList } from 'react-native';
import { countries } from '../../helpers/countries';
import { useTranslation } from "react-i18next";
import {colors} from "../../utils/colors";

interface Country {
  name: string;
  code: string;
  callingCode: string;
}

interface CountryInputProps {
  onChangeText: (text: string) => void;
  value: string;
  onSubmit: (text: string) => void; 
}

export const CountryInputNumber: React.FC<CountryInputProps> = ({ onChangeText, value }) => {
  const [selectedCountry, setSelectedCountry] = useState<Country>(countries[44]); 
  const [phoneNumber, setPhoneNumber] = useState<string>(''); 
  const [modalVisible, setModalVisible] = useState(false);
  const { t } = useTranslation();

  const handleCountryChange = (country: Country) => {
    setSelectedCountry(country);
    setModalVisible(false);
    const fullPhoneNumber = `+${country.callingCode}${phoneNumber}`;  
    onChangeText(fullPhoneNumber); 
  };

  const handlePhoneNumberChange = (phone: string) => {
    setPhoneNumber(phone);
    const fullPhoneNumber = `+${selectedCountry.callingCode}${phone}`; 
    onChangeText(fullPhoneNumber); 
  };

  const handleSubmit = () => {
    const fullPhoneNumber = `+${selectedCountry.callingCode}${phoneNumber}`;
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => setModalVisible(true)} style={styles.countrySelector}>
        <Text style={styles.callingCode}>+{selectedCountry.callingCode}</Text>
        <Text style={styles.countryName}>{selectedCountry.name}</Text>
      </TouchableOpacity>
      <TextInput
        style={styles.input}
        placeholder="Введите номер телефона"
        keyboardType="phone-pad"
        placeholderTextColor={colors.grayScale.gray500}
        onChangeText={handlePhoneNumberChange}
        value={phoneNumber}
      />
      <Modal visible={modalVisible} animationType="slide" transparent={true}>
      <TouchableWithoutFeedback onPress={() => setModalVisible(false)}>
         <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <FlatList
              data={countries}
              keyExtractor={(item) => item.code}
              renderItem={({ item }) => (
                <TouchableOpacity onPress={() => handleCountryChange(item)} style={styles.countryItem}>
                  <Text style={styles.countryText}>{item.name} (+{item.callingCode})</Text>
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
    padding: 10,
    borderColor: '#ddd',
    borderWidth: 1,
    borderRadius: 15,
  },
  countrySelector: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  callingCode: {
    fontSize: 16,
    marginRight: 5,
    color:colors.grayScale.gray800
  },
  countryName: {
    fontSize: 16,
    color: '#007BFF',
  },
  input: {
    flex: 1,
    marginLeft: 10,
    fontSize: 16,
    padding: 8,
    borderColor: '#ddd',
    borderWidth: 1,
    borderRadius: 10,
    color: colors.grayScale. gray900,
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
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  countryText: {
    fontSize: 16,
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
