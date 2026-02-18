import React, { useEffect, useState, useCallback } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  StyleSheet,
  ScrollView,
} from "react-native";
import moment from "moment";
import RNModal from "react-native-modal";
import MyVisits from "../../../assets/icons/MyVisits";
import { useTranslation } from "react-i18next";

interface DatePickerProps {
  color: boolean;
  dataBr: (date: string) => void;
  initialDate: string;
}

export const DatePicker: React.FC<DatePickerProps> = ({
  color,
  dataBr,
  initialDate,
}) => {
  const [isModalVisible, setModalVisible] = useState(false);
  const [selectedDay, setSelectedDay] = useState<number>(1);
  const [selectedMonth, setSelectedMonth] = useState<number>(1);
  const [selectedYear, setSelectedYear] = useState<number>(2024);
  const [selectedDate, setSelectedDate] = useState<string>(initialDate);
  const [previousSelectedDate, setPreviousSelectedDate] = useState("");
  const { t } = useTranslation();

  useEffect(() => {
    if (initialDate) {
      const [day, month, year] = initialDate.split(".").map(Number);
      setSelectedDay(day);
      setSelectedMonth(month);
      setSelectedYear(year);
    }
  }, [initialDate]);

  useEffect(() => {
    if (selectedDate && selectedDate !== previousSelectedDate) {
      dataBr(selectedDate);
      setPreviousSelectedDate(selectedDate);
    }
  }, [selectedDate]);


  const toggleModal = () => {
    setModalVisible(!isModalVisible);
  };

  const handleConfirm = useCallback(() => {
    const date = moment(
      `${selectedYear}-${selectedMonth}-${selectedDay}`,
      "YYYY-MM-DD"
    ).format("YYYY-MM-DD");
    setSelectedDate(date);
    setModalVisible(false); 
  }, [selectedDay, selectedMonth, selectedYear]);

  const renderDays = () => {
    return Array.from({ length: 31 }, (_, i) => (
      <TouchableOpacity
        key={i + 1}
        onPress={() => setSelectedDay(i + 1)}
        style={styles.item}
      >
        <Text style={selectedDay === i + 1 ? styles.selectedText : styles.text}>
          {i + 1}
        </Text>
      </TouchableOpacity>
    ));
  };

  const renderMonths = () => {
    return moment.months().map((month, index) => (
      <TouchableOpacity
        key={index + 1}
        onPress={() => setSelectedMonth(index + 1)}
        style={styles.item}
      >
        <Text
          style={
            selectedMonth === index + 1 ? styles.selectedText : styles.text
          }
        >
          {month}
        </Text>
      </TouchableOpacity>
    ));
  };

  const renderYears = () => {
    return Array.from({ length: 101 }, (_, i) => 2024 - i).map((year) => (
      <TouchableOpacity
        key={year}
        onPress={() => setSelectedYear(year)}
        style={styles.item}
      >
        <Text style={selectedYear === year ? styles.selectedText : styles.text}>
          {year}
        </Text>
      </TouchableOpacity>
    ));
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={toggleModal}>
        <MyVisits color={color} />
      </TouchableOpacity>

      <RNModal isVisible={isModalVisible} onBackdropPress={toggleModal}>
      <TouchableWithoutFeedback onPress={() => setModalVisible(false)}>
         <View style={styles.modalContent}>
          <Text style={styles.modalTitle}>{t("select_date")}</Text>
          <View style={styles.pickerRow}>
            <ScrollView
              style={styles.scrollPicker}
              showsVerticalScrollIndicator={false}
            >
              {renderDays()}
            </ScrollView>
            <ScrollView
              style={styles.scrollPicker}
              showsVerticalScrollIndicator={false}
            >
              {renderMonths()}
            </ScrollView>
            <ScrollView
              style={styles.scrollPicker}
              showsVerticalScrollIndicator={false}
            >
              {renderYears()}
            </ScrollView>
          </View>

          <TouchableOpacity
            style={styles.confirmButton}
            onPress={handleConfirm}
          >
            <Text style={styles.confirmText}>{t("choose")}</Text>
          </TouchableOpacity>
        </View>
      </TouchableWithoutFeedback>
      </RNModal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    backgroundColor: "white",
    padding: 20,
    borderRadius: 10,
    alignItems: "center",
  },
  modalTitle: {
    fontSize: 18,
    marginBottom: 20,
  },
  pickerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
  },
  scrollPicker: {
    width: 100,
    height: 150,
  },
  item: {
    paddingVertical: 10,
    alignItems: "center",
  },
  text: {
    fontSize: 16,
    color: "black",
  },
  selectedText: {
    fontSize: 16,
    color: "#2196F3",
    fontWeight: "bold",
  },
  confirmButton: {
    marginTop: 20,
    padding: 10,
    backgroundColor: "#2196F3",
    borderRadius: 5,
  },
  confirmText: {
    color: "white",
    fontWeight: "bold",
  },
});
