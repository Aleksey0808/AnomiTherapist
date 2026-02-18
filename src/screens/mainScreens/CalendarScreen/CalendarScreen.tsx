import {
  Header,
  DateView,
  Date,
  DayView,
  Day,
  TodayView,
  Today,
} from "./CalendarScreen.styled";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import { StackScreenProps } from "@react-navigation/stack";
import { RootStackParamList } from "../../../navigation/stackProps";
import { ROUTES } from "../../../navigation/routes";
import { Calendar } from "../HomeScreen/DefaultScreen/Calendar";
import { SafeContainer } from "../../../components/SafeContainer/SafeContainer";

type Props = StackScreenProps<RootStackParamList, ROUTES.CALENDAR>;

export const CalendarScreen = ({ route }: Props) => {
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();

  const handleGoWelcomeScreen = () => {
    navigation.navigate(ROUTES.SELECT_WORKING_DAYS);
  };

  const { t } = useTranslation();
  return (
    <SafeContainer>
      <Header>
        <DateView>
          <Date>{moment().format("DD")}</Date>
          <DayView>
            <Day>{moment().format("dddd")}</Day>
            <Day>{moment().format("MMMM YYYY")}</Day>
          </DayView>
        </DateView>
        <TodayView>
          <Today>{t("now")}</Today>
        </TodayView>
      </Header>
      <Calendar navigation={handleGoWelcomeScreen} route={route.name} />
    </SafeContainer>
  );
};
