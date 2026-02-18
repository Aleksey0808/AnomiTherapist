import {useEffect, useRef, useState} from 'react';
import {ResendText, Time} from './Timer.styled';

export const VerifyTimer = ({onPress}) => {
  const [time, setTime] = useState(60);
  const timerRef = useRef(time);

  const resendCode = () => {
    onPress();
    setTime(60);
    timerRef.current = 60;
  };

  useEffect(() => {
    const timerId = setInterval(() => {
      timerRef.current -= 1;
      if (timerRef.current < 0) {
        clearInterval(timerId);
      } else {
        setTime(timerRef.current);
      }
    }, 1000);

    return () => {
      clearInterval(timerId);
    };
  }, [time]);

  return (
    <>
      {time <= 0 ? (
        <ResendText>
          Натисніть, щоб надіслати код
          <Time onPress={resendCode}> знову</Time>
        </ResendText>
      ) : (
        <ResendText>
          Повторне надсилання коду через
          <Time> {time} </Time>c
        </ResendText>
      )}
    </>
  );
};
