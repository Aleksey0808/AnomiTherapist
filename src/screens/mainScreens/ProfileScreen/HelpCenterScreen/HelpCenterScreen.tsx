import React, { useState, useEffect } from "react";
import { SafeContainer, AnotherContainer } from "../../../../utils/generalStyles.styled";
import {
  CategoryButtonsList,
  CategoryButton,
  CategoryButtonText,
  SocialBox,
  SocialView,
  SocialName,
} from "./HelpCenterScreen.styled";
import BackButton from "../../../../components//BackButton/BackButton";
import { useTranslation } from "react-i18next";
import { View, ScrollView, FlatList } from "react-native";
import WhatsApp from "../../../../../assets/icons/WhatsApp";
import WebSite from "../../../../../assets/icons/WebSite";
import Facebook from "../../../../../assets/icons/Facebook";
import Instagram from "../../../../../assets/icons/Instagram";
import FAQItem from "../../../../components/FAQIcon/FAQIcon";
import CustomInput from "../../../../components/CustomInput/CustomInput";

export const faqData = [
  {
    id: 1,
    title: "Що таке Anomi?",
    description:
      "Додаток, який допомагає звернутися до різних спеціалістів і отримати допомогу за допомогою водедзвінків і чатів",
  },
  {
    id: 2,
    title: "Як користуватися Anomi?",
    description:
      "Додаток, який допомагає звернутися до різних спеціалістів і отримати допомогу за допомогою водедзвінків і чатів",
  },
  {
    id: 3,
    title: "Як мені скасувати зустріч?",
    description:
      "Додаток, який допомагає звернутися до різних спеціалістів і отримати допомогу за допомогою водедзвінків і чатів",
  },
  {
    id: 4,
    title: "Як зберегти запис?",
    description:
      "Додаток, який допомагає звернутися до різних спеціалістів і отримати допомогу за допомогою водедзвінків і чатів",
  },
  {
    id: 5,
    title: "Як мені вийти з додатку?",
    description:
      "Додаток, який допомагає звернутися до різних спеціалістів і отримати допомогу за допомогою водедзвінків і чатів",
  },
];

export const HelpCenterScreen = () => {
  const { t } = useTranslation();
  const [selectedId, setSelectedId] = useState(1);
  const [title, setTitle] = useState("Зв'яжіться з нами");
  const [activeFAQ, setActiveFAQ] = useState<number | null>(null);
  const [query, setQuery] = useState("");
  const [filteredData, setFilteredData] = useState(faqData);

  const [social, setSocial] = useState([
    {
      id: 1,
      name: "WhatsApp",
      icon: <WhatsApp />,
      selected: false,
    },
    {
      id: 2,
      name: t("web_site"),
      icon: <WebSite />,
      selected: false,
    },
    {
      id: 3,
      name: "Facebook",
      icon: <Facebook />,
      selected: false,
    },
    {
      id: 4,
      name: "Instagram",
      icon: <Instagram />,
      selected: false,
    },
  ]);

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      const filtered = faqData.filter((item) =>
        item.title.toLowerCase().includes(query.toLowerCase())
      );
      setFilteredData(filtered);
    }, 2000);

    return () => clearTimeout(delayDebounceFn);
  }, [query]);

  //  const onClickSocial = (item: any) => {
  //    let updatedState = social.map((socialItem) =>
  //      socialItem.id === item.id
  //        ? { ...socialItem, selected: true }
  //         : { ...socialItem, selected: false }
  //     );
  //     setSocial(updatedState);
  //   };

  const handleFAQPress = (id: number) => {
    setActiveFAQ((prevActiveId) => (prevActiveId === id ? null : id)); // Открытие/закрытие FAQ элемента
  };

  const onCategoriesBtnClick = (item: string, index: number) => {
    setSelectedId(index);
    setTitle(item);
  };

  const renderItem = ({ item, index }: { item: string; index: number }) => {
    return (
      <CategoryButton
        activeOpacity={0.8}
        onPress={() => onCategoriesBtnClick(item, index)}
        active={selectedId === index ? true : false}
      >
        <CategoryButtonText active={selectedId === index ? true : false}>
          {item}
        </CategoryButtonText>
      </CategoryButton>
    );
  };

  const categories: string[] = ["FAQ", t("contact_us")];

  return (
    <SafeContainer>
      <AnotherContainer>
        <BackButton text={t("help_center")} />
        <CategoryButtonsList
          contentContainerStyle={{
            justifyContent: "space-evenly",
            width: "100%",
          }}
          horizontal={true}
          data={categories}
          keyExtractor={(_, i) => i.toString()}
          //@ts-ignore
          renderItem={renderItem}
        />
        {title === "Зв'яжіться з нами" ? (
          <SocialBox>
            <FlatList
              contentContainerStyle={{
                gap: 10,
                paddingTop: 4,
                paddingBottom: 15,
                paddingHorizontal: 10,
              }}
              data={social}
              keyExtractor={(_, i) => i.toString()}
              renderItem={({ item }) => (
                <SocialView
                  style={{
                    shadowColor: "#000000",
                    shadowOffset: {
                      width: 0,
                      height: 2,
                    },
                    shadowOpacity: 0.17,
                    shadowRadius: 2.54,
                    elevation: 3,
                  }}
                >
                  {item.icon}
                  <SocialName>{item.name}</SocialName>
                </SocialView>
              )}
            />
          </SocialBox>
        ) : (
          <>
            <CustomInput bg={"white"} size={"20"} faqData={faqData} />
              <View
                style={{
                  alignItems: "flex-start",
                  display: "flex",
                  flexDirection: "column",
                  marginBottom: 27,
                }}
              >
                 <FlatList
                contentContainerStyle={{
                  paddingTop: 4,
                  paddingBottom: 15,
                  paddingHorizontal: 10,
                }}
                data={faqData}
                keyExtractor={(_, i) => i.toString()}
                renderItem={({ item }) => (
                  <FAQItem
                    key={item.id}
                    id={item.id}
                    title={item.title}
                    description={item.description}
                    isActive={activeFAQ === item.id}
                    onPress={() => handleFAQPress(item.id)}
                  />
                )}
              /> 
              
                {/* {faqData.map((item) => (
                  <FAQItem
                    key={item.id}
                    id={item.id}
                    title={item.title}
                    description={item.description}
                    isActive={activeFAQ === item.id}
                    onPress={() => handleFAQPress(item.id)}
                  />
                ))}  */}
              </View>
          </>
        )}
      </AnotherContainer>
    </SafeContainer>
  );
};
