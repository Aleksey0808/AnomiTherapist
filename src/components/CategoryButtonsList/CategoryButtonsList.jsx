import PropTypes from "prop-types";
import React from "react";
import {
  CategoryButton,
  CategoryButtonText,
  CategoryList,
} from "./CategoryButtonsList.styled";
import { useTranslation } from "react-i18next";

export const CategoryButtonsList = (props) => {
  const { onReset, selectedId, onButtonPress } = props;
  const { t } = useTranslation();

  return (
    <CategoryList
      reset={onReset}
      contentContainerStyle={{
        justifyContent: "center",
        width: "100%",
      }}
      horizontal={true}
      data={[t("future"), t("done"), t("canceled")]}
      keyExtractor={(_, i) => i}
      renderItem={({ item, index }) => (
        <CategoryButton
          activeOpacity={0.8}
          onPress={() => onButtonPress(item, index)}
          active={selectedId === index ? true : false}
        >
          <CategoryButtonText active={selectedId === index ? true : false}>
            {item}
          </CategoryButtonText>
        </CategoryButton>
      )}
    />
  );
};

CategoryButtonsList.propTypes = {
  onReset: PropTypes.func,
  onButtonPress: PropTypes.func,
  selectedId: PropTypes.number,
};
