/*
    (Stack Navigation)          (Tab Navigation)
    Navegação Principal         Navegacao Home

    Login                       MotoFormulario
    Registrar                   MotoLista
    Home
    Moto                     

*/

import { BottomTabNavigationProp, createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigatorScreenParams } from '@react-navigation/native';
import { createStackNavigator, StackNavigationProp } from '@react-navigation/stack';

type MainStackParamList = {
    Entrar: undefined;
    Registrar: undefined;
    Profile: undefined;
    Home: NavigatorScreenParams<HomeStackParamList>;
}

type HomeStackParamList = {
    Home: undefined;
    MotoFormulario: undefined;
    MotoListagem: undefined;
    Patio: undefined;
    AppMenu: undefined;
}

const HomeNavigator = createBottomTabNavigator<HomeStackParamList>();
const MainNavigator = createStackNavigator<MainStackParamList>();

type MainStackNavigationProp = StackNavigationProp<MainStackParamList, "Entrar">;
type MotoBottomTabNavigationProp = BottomTabNavigationProp<HomeStackParamList, "Home">;

export {
    MainStackParamList, HomeStackParamList,
    HomeNavigator, MainNavigator,
    MainStackNavigationProp, MotoBottomTabNavigationProp
};