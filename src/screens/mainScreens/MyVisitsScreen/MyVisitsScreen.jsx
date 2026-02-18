import React, { useState, useCallback, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import { SafeAreaView } from "react-native";
import { CategoryButtonsList } from "../../../components/CategoryButtonsList/CategoryButtonsList";
import { ConsultationsList } from "../../../components/ConsultationsList/ConsultationsList";
import {
  resetCompletedConsultations,  
  resetCanceledConsultations,   
  resetConsultations,           
} from "../../../redux/expert/expertSlice";
import { useFocusEffect } from "@react-navigation/native";
import {
  getFutureConsultations,
  getCanceledConsultations,
  getCompletedConsultations,
} from "../../../redux/expert/expertOperations";

export const MyVisitsScreen = () => {
  const [selectedId, setSelectedId] = useState(0);
  const [connection, setConnection] = useState("Майбутні");

  const dispatch = useDispatch();

  const { t } = useTranslation();

  useFocusEffect(
    useCallback(() => {
      dispatch(getFutureConsultations(1));
      return () => {};
    }, [])
  );

  const resetAllConsultations = () => {
    dispatch(resetConsultations());
    dispatch(resetCanceledConsultations());
    dispatch(resetCompletedConsultations());
  };

  const onCategoriesBtnClick = (item, index) => {
    resetAllConsultations();
    setSelectedId(index);
    if (item === t("done")) {
      setConnection(t("done"));
      return dispatch(getCompletedConsultations(1));
    } else if (item === t("canceled")) {
      setConnection(t("canceled"));
      return dispatch(getCanceledConsultations(1));
    }
    setConnection(t("future"));
    return dispatch(getFutureConsultations(1));
  };

  return (
    <SafeAreaView style={{ backgroundColor: "#fff", flex: 1 }}>
      <CategoryButtonsList
        onReset={() => dispatch(resetAllConsultations())}
        onButtonPress={onCategoriesBtnClick}
        selectedId={selectedId}
      />
      <ConsultationsList connection={connection} />
    </SafeAreaView>
  );
};
