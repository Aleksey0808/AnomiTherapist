import React, { useState, useEffect, useMemo } from "react";
import { useSelector, useDispatch } from "react-redux";
import { getFutureConsultations } from "../../../../redux/expert/expertOperations";
import {
  selectTotalConsultations,
  selectConsultations,
} from "../../../../redux/expert/expertSelectors";
import CalendarStrip from "react-native-calendar-strip";
import moment from "moment";
import {
  CalendarBox,
  CaledarSetting,
  CalendarSettingsText,
  ScheduleText,
  ArrowView,
  List,
} from "./DefaultScreen.styled";
import Visits from "../../../../../assets/icons/Visits";
import Arrow from "../../../../../assets/icons/Arrow";
import { colors } from "../../../../utils/colors";
import { View, FlatList, SafeAreaView, Dimensions } from "react-native";
import { CardUser } from "../../../../components/CardUser/CardUser";
import { CalendarCard } from "../../../../components/CalendarCard/CalendarCard";
import { useTranslation } from "react-i18next";
import { Array } from "../../../../constants/markedDates";

moment.updateLocale("uk-foo", {
  parentLocale: "uk",
  months: {
    format:
      "Січень_Лютий_Березень_Квітень_Травень_Червень_Липень_Серпень_Вересень_Жовтень_Листопад_Грудень".split(
        "_"
      ),
    standalone:
      "Січень_Лютий_Березень_Квітень_Травень_Червень_Липень_Серпень_Вересень_Жовтень_Листопад_Грудень".split(
        "_"
      ),
    isFormat: /D[oD]?(\[[^\[\]]*\]|\s+)+MMMM?|MMMM?(\[[^\[\]]*\]|\s+)+D[oD]?/,
  },
  weekdays: {
    standalone: "Неділя_Понеділок_Вівторок_Середа_Четверг_Пятниця_Субота".split(
      "_"
    ),
    format:
      "Воскресенье_Понедельник_Вторник_Среду_Четверг_Пятницу_Субботу".split(
        "_"
      ),
    isFormat: /\[ ?[Вв] ?(?:минулу|наступну|цю)? ?\] ?dddd/,
  },
  weekdaysShort: ["Нд", "Пн", "Вт", "Ср", "Чт", "Пт", "Сб"],
  weekdaysMin: ["Нд", "Пн", "Вт", "Ср", "Чт", "Пт", "Сб"],
  longDateFormat: {
    LT: "h:mm A",
    LTS: "h:mm:ss A",
    L: "MM/DD/YYYY",
    l: "M/D/YYYY",
    LL: "MMM Do YYYY",
    ll: "MMM D YYYY",
    LLL: "MMMM Do YYYY LT",
    lll: "MMM D YYYY LT",
    LLLL: "dddd, MMMM Do YYYY LT",
    llll: "ddd, MMM D YYYY LT",
  },
  relativeTime: {
    future: "in %s",
    past: "%s ago",
    s: "a few seconds",
    ss: "%d seconds",
    m: "a minute",
    mm: "%d minutes",
    h: "an hour",
    hh: "%d hours",
    d: "a day",
    dd: "%d days",
    M: "a month",
    MM: "%d months",
    y: "a year",
    yy: "%d years",
  },
  calendar: {
    lastDay: "[Yesterday at] LT",
    sameDay: "[Today at] LT",
    nextDay: "[Tomorrow at] LT",
    lastWeek: "[last] dddd [at] LT",
    nextWeek: "dddd [at] LT",
    sameElse: "L",
  },
  week: {
    dow: 1,
    doy: 7,
  },
  invalidDate: "Невірна дата",
});

export const Calendar = ({ navigation, route }) => {
  const consultation = useSelector(selectConsultations);
  const [markedDays, setmarkedDays] = useState([]);

  const meetingsDates = consultation?.map((item) => ({
    date: item.date.day,
    lines: [
      {
        color: "#429DF0",
        selectedColor: "transparent",
      },
    ],
  }));

  const dispatch = useDispatch();
  const [selected, setSelected] = useState(moment().format("YYYY-MM-DD"));

  const [selectedExpertDay, setSelectedExpertDay] = useState();
  const { t } = useTranslation();
  console.log('selectedExpertDay', selectedExpertDay)

  useEffect(() => {
    dispatch(getFutureConsultations(1));
    setmarkedDays(meetingsDates);
  }, [dispatch]);

  useEffect(() => {
    // setSelected(firstMeet)
    selectConsultationsByDay(selected);
  }, [consultation]);

  const selectConsultationsByDay = (date) => {
    const result = consultation?.filter((item) => {
      if (date === item.date.day) {
        // setSelectedExpertDay(days);
        setSelected(date);
        return item;
      }
      setSelected(date);
      return;
    });
    setSelectedExpertDay(result);
  };
  return (
    <View
      style={{
        marginTop: 12,
        height: Dimensions.get("screen").height,
        flex: 1,
      }}
    >
      <CalendarBox>
        <CalendarStrip
          startingDate={moment().format("YYYY-MM-DD")}
          selectedDate={selected}
          minDate={moment().format("YYYY-MM-DD")}
          maxDate={moment().add(1, "month")}
          numDaysInWeek={6}
          scrollable
          scrollerPaging={true}
          scrollToOnSetSelectedDate={true}
          onWeekScrollStart={() => moment().format("YYYY-MM-DD")}
          style={{ height: 160, paddingTop: 10, borderRadius: 24 }}
          calendarHeaderStyle={{
            display: route === "Calendar" ? "none" : "flex",
            fontSize: 20,
            alignSelf: "flex-start",
            marginHorizontal: 32,
            color: "#429DF0",
          }}
          // calendarHeaderContainerStyle={{
          //   flexDirection: "column",
          //   flexWrap: "wrap",
          // }}
          //calendarHeaderFormat={moment().format("DD MMMM") + "-" + moment().add(5, "days").format("LL")}
          daySelectionAnimation={{
            type: "border",
            duration: 200,
            borderWidth: 1,
            borderHighlightColor: colors.main.primary500,
          }}
          dayComponentHeight={90}
          dayContainerStyle={{
            width: 50,
            height: 80,
            paddingTop: 8,
            paddingBottom: 4,
            borderWidth: 1,
            borderRadius: 12,
            borderColor: "transparent",
            backgroundColor: colors.grayScale.gray50,
          }}
          highlightDateNumberStyle={{
            color: colors.others.white,
            fontSize: 20,
          }}
          highlightDateNameStyle={{ color: colors.others.white, fontSize: 20 }}
          highlightDateContainerStyle={{
            backgroundColor: colors.buttons.btnBlue,
            borderRadius: 12,
            borderColor: "transparent",
          }}
          dateNumberStyle={{
            fontSize: 16,
            paddingTop: 10,
            color: colors.grayScale.gray900,
          }}
          dateNameStyle={{
            fontSize: 16,
            paddingBottom: 14,
            color: colors.grayScale.gray900,
          }}
          markedDates={markedDays}
          onDateSelected={(date) => {
            selectConsultationsByDay(date.format("YYYY-MM-DD"));
            // const result = consultation?.filter((item) => {
            //   if (
            //     date.format("YYYY-MM-DD") === item.date.day &&
            //     item.details.isApproved.status === "pending"
            //   ) {
            //     // setSelectedExpertDay(days);
            //     setSelected(date.format("YYYY-MM-DD"));
            //     return item;
            //   }
            //   setSelected(date.format("YYYY-MM-DD"));
            //   return;
            // });
            // setSelectedExpertDay(result);
          }}
        />
        <CaledarSetting style={{ marginHorizontal: 32 }} onPress={navigation}>
          <Visits color={colors.grayScale.gray600} />
          <CalendarSettingsText>{t("settings")}</CalendarSettingsText>
          <ArrowView>
            <Arrow />
          </ArrowView>
        </CaledarSetting>
      </CalendarBox>
      <View style={{ flex: 1 }}>
        {selectedExpertDay?.length ? (
          <List
            showsVerticalScrollIndicator={false}
            props={selectedExpertDay}
            contentContainerStyle={{
              backgroundColor: "#fff",
              paddingBottom: 20,
            }}
            data={selectedExpertDay}
            keyExtractor={(_, index) => index.toString()}
            renderItem={({ item }) =>
              route === "Home" ? (
                <CardUser connection={"Виконано"} consultation={item} />
              ) : (
                <CalendarCard consultation={item} />
              )
            }
          />
        ) : (
          <ScheduleText>{t("missing_consultations")}</ScheduleText>
        )}
      </View>
    </View>
  );
};
