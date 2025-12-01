import { Ionicons } from '@expo/vector-icons';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { useTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { Provider } from 'react-redux';
import CategoriesScreen from '../screens/CategoriesScreen';
import FavoriteScreen from '../screens/FavoriteScreen';
import MealDetailScreen from '../screens/MealDetailScreen';
import MealsOverviewScreen from '../screens/MealsOverviewScreen';
import store from '../store/redux/store';


const App = () => {
  const Stack = createNativeStackNavigator();
  const Drawer = createDrawerNavigator();
  const theme = useTheme();

  function DrawerNavigator() {
    return (
      <Drawer.Navigator screenOptions={{
        headerStyle: { backgroundColor: '#351401' },
        headerTintColor: 'white',
        sceneStyle: { backgroundColor: '#3f2f25' },
        drawerContentStyle: { backgroundColor: '#351401' },
        drawerActiveBackgroundColor: '#3f2f25',
        drawerActiveTintColor: '#FFFFFF',
        drawerInactiveTintColor: '#ccc',
      }}>
        <Drawer.Screen name="Categories" component={CategoriesScreen} options={{
          title: 'All Categories',
          drawerIcon: ({ color, size }) => (
            <Ionicons name="list" size={size} color={color} />
          )
        }} />
        <Drawer.Screen name="Favorites" component={FavoriteScreen} options={{
          title: 'Your Favorites',
          drawerIcon: ({ color, size }) => (
            <Ionicons name="star" size={size} color={color} />
          )
        }} />
      </Drawer.Navigator>
    )
  }

  return (
    <>
      <StatusBar style={theme.dark ? 'light' : 'dark'} />
      {/* <FavoritesContextProvider> */}
      <Provider store={store}>
        <Stack.Navigator screenOptions={{
          headerStyle: { backgroundColor: '#351401' },
          headerTintColor: 'white',
          contentStyle: { backgroundColor: '#3f2f25' },

        }}>
          <Stack.Screen
            name="MealsCategories"
            component={DrawerNavigator}
            options={{
              title: 'All Categories',
              headerShown: false
            }}
          />
          <Stack.Screen
            name="MealsOverview"
            component={MealsOverviewScreen}
          />
          <Stack.Screen
            name="MealDetail"
            component={MealDetailScreen}
          />
        </Stack.Navigator>
      </Provider>
      {/* </FavoritesContextProvider> */}
    </>
  )
}


export default App