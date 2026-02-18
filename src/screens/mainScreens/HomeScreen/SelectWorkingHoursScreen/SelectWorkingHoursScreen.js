import React, {useEffect, useMemo, useState} from "react";
import {ScrollView, StyleSheet, View, Text, FlatList} from "react-native";
import {
  Container,
  SelectDays,
  DayContainerText,IconBox,
  HourContainer, WorkingHoursContainer, HourText,DayContainer
} from "./SelectWorkingHoursScreen.styles";
import MyHeader from "../../../../components/MyHeader/MyHeader";
import {Box} from "../../../../components/Box";
import {colors} from "../../../../utils/colors";
import {useTranslation} from "react-i18next";
import {Button} from "../../../../components/Button/Button";
import { DAY_MAP_SHORT } from "../../../../constants/general";
import CheckMark from "../../../../../assets/icons/CheckMark";

const availableHours = [
  {id: 1, name: "06.00", checked: false},
  {id: 2, name: "07.00", checked: false},
  {id: 3, name: "08.00", checked: false},
  {id: 4, name: "09.00", checked: false},
  {id: 5, name: "10.00", checked: false},
  {id: 6, name: "11.00", checked: false},
  {id: 7, name: "12.00", checked: false},
  {id: 8, name: "13.00", checked: false},
  {id: 9, name: "14.00", checked: false},
  {id: 10, name: "15.00", checked: false},
  {id: 11, name: "16.00", checked: false},
  {id: 12, name: "17.00", checked: false},
  {id: 13, name: "18.00", checked: false},
  {id: 14, name: "19.00", checked: false},
  {id: 15, name: "20.00", checked: false},
  {id: 16, name: "21.00", checked: false},
  {id: 17, name: "22.00", checked: false},
  {id: 18, name: "23.00", checked: false},
];


export const SelectWorkingHoursScreen = (props) => {
  const {selectedDays} = props?.route?.params ?? {};
  const {t} = useTranslation();
  const [workingDays, setWorkingDays] = useState([]);
  const [selectedDay, setSelectedDay] = useState(null);

  useEffect(() => {
    handleMakeWorkingDays();
  }, [selectedDays]);

  const handleMakeWorkingDays = () => {
    if(!selectedDays.length) return;
    let dates = JSON.parse(JSON.stringify(selectedDays))
    dates.map((day, index) => {
      day.filled = false;
      day.workingHours = availableHours;
      if(index === 0) {day.checked = true; setSelectedDay(day);}
      return day;
    });
    setWorkingDays(dates);
  }

  const handleChangeDays = (type) => {
    workingDays.map(day => {
      if (day.type === type) {
        setSelectedDay(day);
      }
    });
  };

  const handleSelectHour = (selectedHour) => {
    const updatedDays = workingDays.map(day => {
      if (day.name === selectedDay.name) {
        const newDay = day.workingHours.map((hour) => {
          if (hour.name === selectedHour) {
            return {...hour, filled: !hour.filled};
          }
          return hour;
        });
        setSelectedDay({...day, workingHours: newDay});
        return {...day, workingHours: newDay, filled: newDay.filter(el => el.filled).length > 0};
      }
      return {...day, filled: day.workingHours.filter(el => el.filled).length > 0};
    });
    setWorkingDays(updatedDays);
  }

  const handlePressContinue = () => {
    let schedule = [];
    if(workingDays?.length) {
      workingDays.map(day => {
        if(day.filled) {
          let workingHoursArray = []
          day.workingHours.map(oneHour => {
            if(oneHour.filled) {
              workingHoursArray.push( oneHour.name)
            }
          })
          const dayName = day.type.toLowerCase()
          schedule.push({[dayName]: workingHoursArray})
        }
      })    }
    props.navigation.navigate('GeneralInfo', {selectedDays: schedule});
  }

  return (
    <Container>
      <MyHeader backButton title={t('select_working_days')} onPress={()=>{setSelectedDay(null)}}/>
      <Box style={styles.dataContainer}>
        <ScrollView>
          <Box pt={24} pl={24} pr={24} pb={24}>
            <SelectDays>{t('configure_working_week')}</SelectDays>
          </Box>
         
            {!!workingDays.length && <FlatList
            data={workingDays}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{paddingLeft:24, paddingRight: 12}}
            renderItem={({item, index}) => {
              const isActive = item.checked
              return <DayContainer key={item.id} isActive={isActive}
              isSelected={selectedDay.type === item.type}
              onPress={() => {
                handleChangeDays(item.type);
              }}
              disabled={!isActive}
              >
                {item.filled && <IconBox><CheckMark/></IconBox>}
                <DayContainerText  isActive={isActive}
                   isSelected={selectedDay.type === item.type}
                >{DAY_MAP_SHORT[item.type]}</DayContainerText>
              </DayContainer>
            }}
            />}

  
          <Box pt={20} pb={16}  pl={24} pr={24}>
            <SelectDays>{t('select_working_hours')}</SelectDays>
          </Box>
          <WorkingHoursContainer>
            {(selectedDay?.workingHours ?? []).map((hour) => (
              <HourContainer
              key={hour.id}
                checked={hour.filled}
                onPress={() => {
                  handleSelectHour(hour.name);
                }}>
                <HourText checked={hour.filled}>{hour.name}</HourText>
              </HourContainer>
            ))}
          </WorkingHoursContainer>
        </ScrollView>
        <Box pl={24} pr={24}>
        <Button
          disabled={workingDays.filter(el => el.filled).length !== workingDays.filter(el => el.checked).length}
          onPress={handlePressContinue}
          text={t('next')}
        />
        </Box>
      </Box>
    </Container>
  )
}

const styles = StyleSheet.create({
  iconCheckBoxStyle: {
    borderColor: "#429DF0",
    borderWidth: 3,
    borderRadius: 6,
  },
  checkBoxText: {
    textDecorationLine: "none",
    fontFamily: "Roboto-Medium",
    color: "#212121",
    fontSize: 14
  },
  dataContainer: {
    height: '100%',
    paddingBottom: 48,
    backgroundColor: colors.others.white,
  }
})

