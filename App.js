
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';

import CariKota from './screens/CariKota';
import Cuaca from './screens/Cuaca';

const Stack = createNativeStackNavigator();

const Y2KTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: '#43e243',
    background: '#F8F2FF',
    card: '#FFFFFF',
    text: '#17152E',
    border: '#E5D8FF',
    notification: '#63D9FF',
  },
};

export default function App() {
  return (
    <NavigationContainer theme={Y2KTheme}>
      <StatusBar style="dark" />

      <Stack.Navigator
        screenOptions={{
          headerStyle: {
            backgroundColor: '#FFD6F1',
          },

          headerTintColor: '#17152E',

          headerTitleStyle: {
            fontSize: 20,
            fontWeight: '900',
            letterSpacing: 1,
          },

          headerShadowVisible: false,

          headerBackTitle: 'Back',

          contentStyle: {
            backgroundColor: '#F8F2FF',
          },

          animation: 'slide_from_right',
        }}
      >
        <Stack.Screen
          name="CariKota"
          component={CariKota}
          options={{
            title: '✦ FIND YOUR CITY',
          }}
        />

        <Stack.Screen
          name="Cuaca"
          component={Cuaca}
          options={({ route }) => ({
            title: `✦ ${route.params.kota.name}`,
          })}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
