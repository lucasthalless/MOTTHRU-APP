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
    MotoListagem: undefined;
    Patio: undefined;
    AppMenu: undefined;
}

type MotoStackParamList = {
    MotoListagem: undefined
    MotoForm: undefined
    MotoUpdate: undefined
}

const HomeNavigator = createBottomTabNavigator<HomeStackParamList>();
const MainNavigator = createStackNavigator<MainStackParamList>();
const MotoNavigator = createStackNavigator<MotoStackParamList>();

type MainStackNavigationProp = StackNavigationProp<MainStackParamList, "Entrar">;
type MotoStackNavigatorProp = StackNavigationProp<MotoStackParamList, "MotoListagem">;
type MotoBottomTabNavigationProp = BottomTabNavigationProp<HomeStackParamList, "Home">;

export {
    MainStackParamList, HomeStackParamList,
    HomeNavigator, MainNavigator, MotoNavigator,
    MainStackNavigationProp, MotoBottomTabNavigationProp, MotoStackNavigatorProp
};