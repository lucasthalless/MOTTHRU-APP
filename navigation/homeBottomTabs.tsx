import { AppMenu } from '../view/AppMenu';
import { HomeView } from '../view/Home';
import { MotoListView } from '../view/Moto/MotoList';
import { PatioView } from '../view/Patio/PatioView';
import { HomeNavigator } from './navigationDefinition';
import { MaterialIcons } from '@expo/vector-icons';

const { Navigator, Screen } = HomeNavigator;

export function BottomTabs() {

  return (
    <Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: "#231f20",
          borderTopWidth: 0
        },
        tabBarActiveTintColor: "#0c8f41",
        tabBarIcon: () => {
          let iconName: keyof typeof MaterialIcons.glyphMap;

          if (route.name === "Home") {
            iconName = "home";
          } else if (route.name === "MotoListagem") {
            iconName = "two-wheeler";
          } else if (route.name === "Patio") {
            iconName = "wifi-tethering";
          } else if (route.name === "AppMenu") {
            iconName = "menu";
          } else {
            iconName = "circle";
          }

          return <MaterialIcons name={iconName} size={24} color={"#ebebeb"} />;
        },
      })}
    >
      <Screen name="Home" component={HomeView} />
      <Screen name="MotoListagem" component={MotoListView} />
      <Screen name="Patio" component={PatioView} />
      <Screen name="AppMenu" component={AppMenu} />
    </Navigator>
  );
}
