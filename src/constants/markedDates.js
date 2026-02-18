import { useSelector } from "react-redux";
import { selectConsultations } from "../redux/expert/expertSelectors";
import moment from "moment";

export const Array = () => {
    const consultation = useSelector(selectConsultations);
    const meetingsDates = consultation?.map(item => item.date.day);
    const result = meetingsDates ? markedDatesArray = [
        {
          date: meetingsDates[0],
          lines: [
            {
              color: "#429DF0",
              selectedColor: "transparent",
            },
          ],
        },
        {
          date: meetingsDates[1],
          lines: [
            {
              color: "#429DF0",
              selectedColor: "transparent",
            },
          ],
        },
        {
          date: meetingsDates[2],
          lines: [
            {
              color: "#429DF0",
              selectedColor: "transparent",
            },
          ],
        },
        {
          date: meetingsDates[3],
          lines: [
            {
              color: "#429DF0",
              selectedColor: "transparent",
            },
          ],
        },
        {
          date: meetingsDates[4],
          lines: [
            {
              color: "#429DF0",
              selectedColor: "transparent",
            },
          ],
        },
        {
            date: meetingsDates[5],
            lines: [
              {
                color: "#429DF0",
                selectedColor: "transparent",
              },
            ],
          },
          {
            date: meetingsDates[6],
            lines: [
              {
                color: "#429DF0",
                selectedColor: "transparent",
              },
            ],
          },
          {
            date: meetingsDates[7],
            lines: [
              {
                color: "#429DF0",
                selectedColor: "transparent",
              },
            ],
          },
          {
            date: meetingsDates[8],
            lines: [
              {
                color: "#429DF0",
                selectedColor: "transparent",
              },
            ],
          },
          {
            date: meetingsDates[9],
            lines: [
              {
                color: "#429DF0",
                selectedColor: "transparent",
              },
            ],
          },
          {
            date: meetingsDates[10],
            lines: [
              {
                color: "#429DF0",
                selectedColor: "transparent",
              },
            ],
          },
      ] : 
      oneDay = [
          {
            date: moment().format("YYYY-MM-DD"),
            lines: [
              {
                color: "#429DF0",
                selectedColor: "transparent",
              },
            ],
          },
      ]
      return result
    }
