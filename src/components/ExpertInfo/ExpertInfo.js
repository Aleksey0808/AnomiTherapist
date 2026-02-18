import React, {useMemo} from 'react';
import {View, ScrollView} from 'react-native'
import { AboutMe, SubTitle, Title, Text } from './ExpertInfo.styled';
import MyHeader from '../MyHeader/MyHeader';
import {CardExpert} from '../CardExpert/CardExpert';
import { useTranslation } from "react-i18next";

export const ExpertInfo = ({selectedDays, expert}) => {
    const {t} = useTranslation();
  
    const {
      _id,
      description,
      languages,
      education,
      defaultSchedule,
    } = expert;
  
    const workingSchedule = useMemo(()=>{
      let result = ''
       selectedDays.map(elem => {
        const [key, value] = Object.entries(elem)[0];
        result += `${t(key)}: ${value.join(', ')}\n`
  
      })
      return result
    },[selectedDays])
  
    const lang = useMemo(()=>{
      return languages?.map(elem => t('language_' + elem))
    },[]);

return (
    <View style={{flex: 1}}>
        <MyHeader backButton title={t("preview")} />
        <CardExpert expert={expert} />
      <ScrollView showsVerticalScrollIndicator={false} style={{
        paddingHorizontal: 6
      }}>
        <AboutMe>
          <Title>{t("about_me")}</Title>

          <SubTitle
            seeMoreText={t("more")}
            seeLessText={t("less")}
            numberOfLines={3}
            seeMoreStyle={{ color: "#429DF0" }}
            seeLessStyle={{ color: "#429DF0" }}
            style={{fontSize: 18, lineHeight: 23, fontFamily: "Roboto-Medium", fontWeight: 400 }}
          >
            {description}
          </SubTitle>
        </AboutMe>
    
      <Title>{t("speaking_language")}</Title>
      <Text>{lang?.join(', ')}</Text>
      <Title>{t("chosen_days")}</Title>
      <Text>{workingSchedule}</Text>
      {education?.lenght && 
      <View>
        <Title>{t("education")}</Title>
        {education.map((elem, index) => {
          return (
          <View>
            <Text>{elem.university}</Text>
            <Text>{`${elem.specialization}, ${elem.startYear} - ${elem.endYear}`}</Text>
          </View>)
        })}
      <Text>{education}</Text>
      </View>}

      </ScrollView>
    </View>
)
}