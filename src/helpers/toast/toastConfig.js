
import {
  Container,
  Wrapper,
  Title,
  Text1,
} from "./toastConfig.styled";

export const toastConfig = {
  ok: ({ text1, text2 }) => (
    <Container style={{ 
      borderLeftColor: '#07BD74',
      shadowOffset: { width: 5, height: 15 },
       shadowRadius: 10,
       shadowColor: "rgb(6, 12, 20)",
       shadowOpacity: 0.1,
       elevation: 7,
     }}>
      <Wrapper>
        <Title>{text1}</Title>
        <Text1>{text2}</Text1>
      </Wrapper>
    </Container>
  ),
  err: ({ text2, text1 }) => (
    <Container style={{
       borderLeftColor: '#F75555',
       shadowOffset: { width: 5, height: 15 },
       shadowRadius: 10,
       shadowColor: "rgb(6, 12, 20)",
       shadowOpacity: 0.1,
       elevation: 7,
        }}>
     <Wrapper>
        <Title>{text1}</Title>
        <Text1>{text2}</Text1>
      </Wrapper>
      
    </Container>
  ),
};
