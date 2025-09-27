import {useWindowDimensions} from "react-native";

export const breakpoints = {
    small: 320,
    medium: 768,
    large: 1024,
};

export const useBreakpoint = () => {
    const { width } = useWindowDimensions();

    return {
        isSmall: width < breakpoints.medium,
        isMedium: width >= breakpoints.medium && width < breakpoints.large,
        isLarge: width >= breakpoints.large,
    };
};