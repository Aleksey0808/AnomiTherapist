import React, { useEffect, useMemo, useState } from "react";

import Star from "../../../assets/icons/Star";
import {
  Container,
  AvatarDefault,
  InfoContainer,
  Name,
  Price,
  PriceNumber,
  PriceTime,
  Status,
  GradeContainer,
  Grade,
  Reviews,
} from "./CardExpert.styled";
import { useTranslation } from "react-i18next";

export const CardExpert = ({ expert }) => {
  const {
    name,
    specialization,
    rate,
    price,
    country,
    reviews,
    _id,
    avatar,
    isFavorite,
  } = expert;

  const { t } = useTranslation();

  const specializations = useMemo(() => {
    return specialization?.map((elem) =>
      t("specialization_" + elem.toLowerCase())
    );
  }, []);

  return (
    <Container
      activeOpacity={1}
      onPress={() => OnClick()}
      style={{
        shadowOffset: { width: 0, height: 5 },
        shadowRadius: 10,
        shadowColor: "rgb(4, 6, 15)",
        shadowOpacity: 0.05,
        elevation: 5,
      }}
    >
      <AvatarDefault
        source={{
          uri: `https://anomi.fra1.digitaloceanspaces.com/expert-avatars/${avatar}`,
        }}
      />

      <InfoContainer>
        <Name>{name}</Name>
        <Status>{specializations?.join(", ")}</Status>
        <Price>
          <PriceNumber>{price === 0 ? t("free") : `₴${price}`}</PriceNumber>
          <PriceTime>{price === 0 ? "🇺🇦" : `/${t("hour_short")}`}</PriceTime>
        </Price>
        {/* <GradeContainer>
          {show ? (
            <Text>{country}</Text>
          ) : ( */}
        <GradeContainer>
          <Star size={14} />
          <Grade>{rate}</Grade>
          <Reviews>({`${reviews | 0} ${t("reviews_count")}`})</Reviews>
        </GradeContainer>
      </InfoContainer>
    </Container>
  );
};
