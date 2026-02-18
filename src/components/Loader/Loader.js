import { BarIndicator } from "react-native-indicators";
import { useSelector } from "react-redux";
import { selectIsLoading } from "../../redux/auth/selectors";
// import {
//   selectExpertsIsLoading,
//   selectExpertsLoadOnPage,
//   selectPage,
// } from "../../redux/specialist/specialistSelectors";
import { LoaderView, OnPageLoaderView } from "./Loader.styled";

export const Loader = () => {
  const isLoading = useSelector(selectIsLoading);
  // const isLoadingExperts = useSelector(selectExpertsIsLoading);
  // const onPage = useSelector(selectExpertsLoadOnPage);
  // const page = useSelector(selectPage);

  return (
    <>
      {(isLoading) ? (
        <OnPageLoaderView>
          <BarIndicator color="#1CA9F9" count={6} />
        </OnPageLoaderView>
      ) : (
        <>
          {(isLoading ) && (
            <LoaderView>
              <BarIndicator color="#1CA9F9" count={6} />
            </LoaderView>
          )}
        </>
      )}
    </>
  );

  // return (
  //   <>
  //     {(isLoading || isLoadingExperts) && onPage && page === 1 ? (
  //       <OnPageLoaderView>
  //         <BarIndicator color="#1CA9F9" count={6} />
  //       </OnPageLoaderView>
  //     ) : (
  //       <>
  //         {(isLoading || isLoadingExperts) && !onPage && (
  //           <LoaderView>
  //             <BarIndicator color="#1CA9F9" count={6} />
  //           </LoaderView>
  //         )}
  //       </>
  //     )}
  //   </>
  // );
};
