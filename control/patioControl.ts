import { useNavigation } from "@react-navigation/native";
import { HomeBottomTabNavigationProp } from "../navigation/navigationDefinition";


const usePatioControl = () => {
    const navigation = useNavigation<HomeBottomTabNavigationProp>();

    const navigateToPatio = () => {
        navigation.navigate("Patio");
    }

    return {
        navigateToPatio
    }
}

export { usePatioControl };