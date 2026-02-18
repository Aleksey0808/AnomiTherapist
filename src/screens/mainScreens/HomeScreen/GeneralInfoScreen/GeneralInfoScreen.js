import React, { useState } from "react";
import { View, Image } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { selectExpert } from "../../../../redux/auth/selectors";
import { selectIsError } from "../../../../redux/expert/expertSelectors.js";
import { Button } from "../../../../components/Button/Button";
import { useTranslation } from "react-i18next";
import { AboutMe, SubTitle, Title, Text } from "./GeneralInfoScreen.styled";
import {
  setDefaultSchedule,
  updateDefaultSchedule,
} from "../../../../redux/expert/expertOperations";
import { getCurrentExpert } from "../../../../redux/auth/operations";
import { ExpertInfo } from "../../../../components/ExpertInfo/ExpertInfo";
import { SafeContainer } from "../../../../components/SafeContainer/SafeContainer.tsx";

export const GeneralInfoScreen = ({ navigation, route }) => {
  const { selectedDays } = route.params;
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const [scheduleUpdated, setScheduleUpdated] = useState(false);
  const expert = useSelector(selectExpert);
  const isError = useSelector(selectIsError);

  const { defaultSchedule } = expert;

  const isEmpty = (obj) => {
    if (obj == null) return true;
    if (Array.isArray(obj)) {
      return obj.length === 0;
    }
    if (Object.keys(obj).length === 7) {
      return Object.values(obj).every((arr) => arr.length === 0);
    }
    return Object.keys(obj).length === 0;
  };
  const handleConfirm = () => {
    if (scheduleUpdated) {
      navigation.push("Main");
    } else {
      const transformedData = {};
      selectedDays.forEach((obj) => {
        for (const [day, times] of Object.entries(obj)) {
          transformedData[day] = times.map((time) => {
            // console.log('TIME', time)
            const formattedTime = time.replace(".", "-");
            return formattedTime;
          });
        }
        if (!isEmpty(defaultSchedule)) {
          dispatch(updateDefaultSchedule(transformedData)).then((response) => {
            dispatch(getCurrentExpert());
            setScheduleUpdated(true);
          });
        } else {
          dispatch(setDefaultSchedule(transformedData)).then((response) => {
            dispatch(getCurrentExpert());
            setScheduleUpdated(true);
          });
        }
      });
    }
  };
  const scheduleSavedSuccessfullyBlock = () => {
    return (
      <View
        style={{
          flex: 1,
          alignItems: "center",
          paddingTop: 80,
        }}
      >
        {!isError ? 
        <>
        <Image
          source={require("../../../../../assets/images/verify-modal.png")} 
          style={{ width: 188, height: 182, marginBottom: 32 }}
        />
        <Title>{t("congrats")}</Title>
        <Text style={{ paddingHorizontal: 24, textAlign: "center" }}>
          {t("data_successfully_saved")}
        </Text> 
        </>
        :
        <>
        <Image
               source={require("../../../../../assets/images/rejectConsult.png")}
               style={{ width: 180, height: 180, marginBottom: 32 }}
             />
             <Title>{t("oops_failed")}</Title>
             <Text style={{ paddingHorizontal: 24, textAlign: "center" }}>
               {t("failed_schedule")}
             </Text>
             </>
      }  
      </View>
    );
  };
  // // const scheduleSavedSuccessfullyBlock = () => {
  // //   {isError ? <View
  // //       style={{
  // //         flex: 1,
  // //         alignItems: "center",
  // //         paddingTop: 80,
  // //       }}
  // //     >
  // //       <Image
  // //         source={require("../../../../../assets/images/rejectConsult.png")}
  // //         style={{ width: 180, height: 180, marginBottom: 32 }}
  // //       />
  // //       <Title>{t("oops_failed")}</Title>
  // //       <Text style={{ paddingHorizontal: 24, textAlign: "center" }}>
  // //         {t("failed_schedule")}
  // //       </Text>
  // //     </View> :
  // //     <View
  // //     style={{
  // //       flex: 1,
  // //       alignItems: "center",
  // //       paddingTop: 80,
  // //     }}
  // //   >
  // //     <Image
  // //       source={require("../../../../../assets/images/verify-modal.png")}
  // //       style={{ width: 180, height: 180, marginBottom: 32 }}
  // //     />
  // //     <Title>{t("congrats")}</Title>
  // //     <Text style={{ paddingHorizontal: 24, textAlign: "center" }}>
  // //       {t("data_successfully_saved")}
  // //     </Text>
  // //   </View>
  // //   }
  // // };

  return (
    <SafeContainer>
      {scheduleUpdated ? (
        scheduleSavedSuccessfullyBlock()
      ) : (
        <ExpertInfo selectedDays={selectedDays} expert={expert} />
      )}
      <Button
        text={scheduleUpdated ? t("back_to_main_screen") : t("confirm")}
        onPress={handleConfirm}
      />
    </SafeContainer>
  );
};
