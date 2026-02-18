import React, {useState} from "react";
import {StyleSheet} from "react-native";
import {Container, DaysContainer, SelectDays, DayCheckContainer} from "./SelectWorkingDaysScreen.styles";
import MyHeader from "../../../../components/MyHeader/MyHeader";
import {Box} from "../../../../components/Box";
import BouncyCheckbox from "react-native-bouncy-checkbox";
import {Button} from "../../../../components/Button/Button";
import {colors} from "../../../../utils/colors";
import {useTranslation} from "react-i18next";
import { DAY_MAP_GENERAL } from "../../../../constants/general";

export const SelectWorkingDaysScreen = ({navigation}) => {
  const {t} = useTranslation();

  const [daysList, setDayaList] = useState([
    {id: 1, name: t('monday'), checked: false, type: DAY_MAP_GENERAL.MONDAY},
    {id: 2, name: t('tuesday'), checked: false, type: DAY_MAP_GENERAL.TUESDAY},
    {id: 3, name: t('wednesday'), checked: false, type: DAY_MAP_GENERAL.WEDNESDAY},
    {id: 4, name: t('thursday'), checked: false, type: DAY_MAP_GENERAL.THURSDAY},
    {id: 5, name: t('friday'), checked: false, type: DAY_MAP_GENERAL.FRIDAY},
    {id: 6, name: t('saturday'), checked: false, type: DAY_MAP_GENERAL.SATURDAY},
    {id: 7, name: t('sunday'), checked: false, type: DAY_MAP_GENERAL.SUNDAY},
  ]);

  const handleChangeDays = (type) => {
    const updatedDays = daysList.map(day => {
      if (day.type === type) {
        return {...day, checked: !day.checked};
      }
      return day;
    });
    setDayaList(updatedDays);
  };

  const handlePressContinue = () => {
    const selectedDays = daysList.filter(day => day.checked);
    navigation.navigate('SelectWorkingHours', {selectedDays: selectedDays});
  }

  return (
    <Container>
      <MyHeader backButton title={t('select_working_days')}/>
      <Box style={styles.dataContainer} pl={24} pr={24}>
        <Box>
          <Box pt={24}>
            <SelectDays>{t('select_working_days_desc')}</SelectDays>
          </Box>
          <DaysContainer>
            {daysList.map((day) => (
              <DayCheckContainer key={`day-${day.id}`}>
                <BouncyCheckbox
                  size={23}
                  fillColor="#429DF0"
                  unfillColor="#fff"
                  iconStyle={styles.iconCheckBoxStyle}
                  text={day.name}
                  textStyle={styles.checkBoxText}
                  isChecked={day.checked}
                  onPress={() => {
                    handleChangeDays(day.type);
                  }}
                />
              </DayCheckContainer>
            ))}
          </DaysContainer>
        </Box>
        <Button
          disabled={daysList.filter(el => el.checked).length === 0}
          onPress={handlePressContinue}
          text={t('next')}
        />
      </Box>
    </Container>
  )
}


const styles = StyleSheet.create({
  iconCheckBoxStyle: {
    borderColor: "#429DF0",
    borderWidth: 3,
    borderRadius: 8,
    marginRight: -10
    
  },
  checkBoxText: {
    textDecorationLine: "none",
    fontFamily: "Roboto-Medium",
    color: "#212121",
    fontSize: 14,
  },
  dataContainer: {
    height: '100%',
    paddingBottom: 48,
    backgroundColor: colors.others.white,
  }
})
