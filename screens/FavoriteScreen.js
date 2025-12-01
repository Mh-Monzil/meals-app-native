import { FlatList, StyleSheet, Text, View } from 'react-native';
import { useSelector } from 'react-redux';
import MealItem from '../components/MealItem';
import { MEALS } from '../data/dummy-data';

const FavoriteScreen = () => {
  // const { ids } = useContext(FavoritesContext)
  const { ids } = useSelector((state) => state.favoriteMeals);

  const displayMeals = MEALS.filter((meal) => ids.includes(meal.id));

  function renderMealItem({ item }) {
    return <MealItem item={item} />;
  }

  if (displayMeals.length === 0) {
    return (
      <View style={styles.container}>
        <Text style={styles.text}>You have no favorite meals yet!</Text>
      </View>
    )
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={displayMeals}
        keyExtractor={(item) => item.id}
        renderItem={renderMealItem}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
  },
})

export default FavoriteScreen