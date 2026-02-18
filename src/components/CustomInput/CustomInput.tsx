import React from "react";
import { useState } from "react";
import {SafeAreaView, TextInput, View, Text, ScrollView} from "react-native";
import { SearchIcon } from "../SearchBar/SearchBar.styled";
import Search from "../../../assets/icons/Search";
import {styles} from "./CustomInput.styled";
import { colors } from "../../utils/colors";

type CustomInputProps = {
  faqData: Array<{ id: number; title: string; description: string }>;
  bg?: string;
  size?: string;
};

const CustomInput: React.FC<CustomInputProps> = ({ faqData, bg, size })=>{
  const [inputText, setInputText] = useState<string>("");
  const [focus, setFocus] = useState(false)

  const filteredFAQ = faqData.filter((item) =>
    item.title.toLowerCase().includes(inputText.toLowerCase())
  );

  const handleFocus = () => {
    setFocus(!focus);
  };

  const handleBlur = () => {
    setFocus(focus);
  };

  return (
    <SafeAreaView>
      <View style={{display: "flex", marginHorizontal:8,}}>
    {/* <SearchIcon>
      <Search bg={focus ? colors.buttons.btnBlue : colors.grayScale.gray100} size={size}/>
    </SearchIcon> */}
     
    <TextInput
      style={[styles.input, focus && styles.active]}
      onChangeText={setInputText}
      placeholder="Пошук"
      placeholderTextColor={colors.grayScale.gray500}
      value={inputText}
      onFocus={handleFocus}
      onBlur={handleBlur} 
    />
    </View>
    {inputText !== "" && filteredFAQ.length > 0 && (<>
  <View style={styles.results}>
  <ScrollView>
    {filteredFAQ.map((item, index) => (
      <View
      style={[
        styles.resultWrapper,
        index === filteredFAQ.length - 1 && { paddingBottom: 0}, // Убираем отступ для последнего элемента
      ]}
      key={item.id}
    >
        <Text style={styles.resultItem}>
          {item.title}
        </Text>
        {index !== filteredFAQ.length - 1 && <View style={styles.line}></View>}
      </View>
    ))}
  </ScrollView>
  </View>
  </>
)}
    
  </SafeAreaView>
  )
}

export default CustomInput;