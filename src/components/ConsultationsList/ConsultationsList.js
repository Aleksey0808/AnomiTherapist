import React, { useCallback, useMemo, useState, useEffect } from "react";
import { View, FlatList, Dimensions, StyleSheet, Image } from "react-native";
import { useSelector, useDispatch } from "react-redux";
import { CardVisit } from "../CardVisit/CardVisit";
import { useTranslation } from "react-i18next";
import {
  selectConsultations,
  selectTotalConsultations,
  selectCanceledConsultations,
  selectTotalCanceledConsultations,
  selectCompletedConsultations,
  selectTotalCompletedConsultations,
} from "../../redux/expert/expertSelectors";
import {
  getFutureConsultations,
  getCompletedConsultations,
  getCanceledConsultations,
} from "../../redux/expert/expertOperations";
import {
  NotFoundText,
  NotFoundTitle,
  NotFoundView,
} from "./ConsultationsList.styled";

const { height } = Dimensions.get("window");

export const ConsultationsList = ({ connection }) => {
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const [page, setPage] = useState(1);
  const [pageCanceled, setPageCanceled] = useState(1);
  const [pageCompleted, setPageCompleted] = useState(1);

  const consultation = useSelector(selectConsultations);
  const total = useSelector(selectTotalConsultations);
  const consultationCanceled = useSelector(selectCanceledConsultations);
  const totalCanceled = useSelector(selectTotalCanceledConsultations);
  const consultationCompleted = useSelector(selectCompletedConsultations);
  const totalCompleted = useSelector(selectTotalCompletedConsultations);

  useEffect(() => {
    setPage(1);
    setPageCanceled(1);
    setPageCompleted(1);
  }, [connection]);

  const selectedConsultationList = useMemo(() => {
    if (connection === "Виконано") return consultationCompleted;
    if (connection === "Скасовано") return consultationCanceled;
    return consultation;
  }, [connection, consultation, consultationCompleted, consultationCanceled]);

  const loadMore = () => {
    if (connection === "Виконано") {
      if (totalCompleted && totalCompleted > consultationCompleted.length) {
        const newPage = pageCompleted + 1;
        dispatch(getCompletedConsultations(newPage));
        setPageCompleted(newPage);
      }
    }
    if (connection === "Скасовано") {
      if (totalCanceled && totalCanceled > consultationCanceled.length) {
        const newPage = pageCanceled + 1;
        dispatch(getCanceledConsultations(newPage));
        setPageCanceled(newPage);
      }
    }
    if (total && total > consultation.length) {
      const newPage = page + 1;
      dispatch(getFutureConsultations(newPage));
      setPage(newPage);
    }
  };

  const emptyConsultationImage = useCallback(() => {
    if (connection === "Виконано") {
      return (
        <Image
          source={require("../../../assets/images/finished-v.png")}
          style={styles.emptyImage}
          resizeMode="contain"
        />
      );
    }
    if (connection === "Скасовано") {
      return (
        <Image
          source={require("../../../assets/images/canceled-v.png")}
          style={styles.emptyImage}
          resizeMode="contain"
        />
      );
    }
    return (
      <Image
        source={require("../../../assets/images/future-v.png")}
        style={styles.emptyImage}
        resizeMode="contain"
      />
    );
  }, [connection]);

  const filteredConsultationList = useMemo(() => {
    if (connection === "Майбутні") {
      return selectedConsultationList.filter(
        (item) =>
          item !== null &&
          item !== undefined &&
          item.details.isApproved.status === "approved"
      );
    }
    return selectedConsultationList.filter(
      (item) => item !== null && item !== undefined
    );
  }, [selectedConsultationList]);

  const renderItem = useCallback(
    ({ item }) => <CardVisit item={item} connection={connection} />,
    [connection]
  );

  return (
    <View style={styles.container}>
      {filteredConsultationList.length ? (
        <FlatList
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          data={filteredConsultationList}
          keyExtractor={(_, index) => index.toString()}
          renderItem={renderItem}
          initialNumToRender={20}
          maxToRenderPerBatch={10}
          onEndReachedThreshold={0.2}
          onEndReached={() => {
            loadMore();
          }}
        />
      ) : (
        <NotFoundView>
          {emptyConsultationImage()}
          <NotFoundTitle
            style={{
              fontWeight: 700,
              marginBottom: 4,
              fontSize: 20,
              marginTop: 24,
            }}
          >
            {t("not_found")}
          </NotFoundTitle>
          <NotFoundText>{t("you_have_no_visits_yet")}</NotFoundText>
        </NotFoundView>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    height: height,
  },
  list: {
    paddingTop: 4,
    paddingBottom: 15,
    paddingHorizontal: 24,
    backgroundColor: "#fff",
  },
  emptyImage: {
    width: 300,
    height: 200,
    alignSelf: "center",
  },
});
