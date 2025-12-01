import { Image } from 'expo-image';
import { useCallback, useLayoutEffect } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import IconButton from '../components/IconButton';
import MealDetails from '../components/MealDetails';
import { MEALS } from '../data/dummy-data';
import { addFavorite, removeFavorite } from '../store/redux/favoriteSlice';

const MealDetailScreen = ({ route, navigation }) => {
  // const { ids, addFavorite, removeFavorite } = useContext(FavoritesContext);
  const { ids } = useSelector((state) => state.favoriteMeals);
  const dispatch = useDispatch();
  const { mealId } = route.params;

  const selectedMeal = MEALS.find((meal) => meal.id === mealId);

  const mealIsFavorite = ids.includes(mealId);

  // const toggleFavoriteMeals = useCallback(() => {
  //   if (mealIsFavorite) {
  //     removeFavorite(mealId);
  //   } else {
  //     addFavorite(mealId);
  //   }
  // }, [mealIsFavorite, removeFavorite, addFavorite, mealId]);

  const toggleFavoriteMeals = useCallback(() => {
    if (mealIsFavorite) {
      dispatch(removeFavorite({ id: mealId }));
    } else {
      dispatch(addFavorite({ id: mealId }));
    }
  }, [mealIsFavorite, dispatch, mealId]);

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => {
        return <IconButton icon={mealIsFavorite ? "star" : "star-outline"} color="white" onPress={toggleFavoriteMeals} />
      }
    })
  }, [navigation, mealIsFavorite, toggleFavoriteMeals])

  return (
    <ScrollView>
      <View style={styles.container}>
        <Image
          source={{ uri: selectedMeal.imageUrl }}
          style={styles.image}
        />
        <Text style={styles.title}>{selectedMeal.title}</Text>
        <MealDetails
          duration={selectedMeal.duration}
          complexity={selectedMeal.complexity}
          affordability={selectedMeal.affordability}
          textStyle={styles.detailText}
        />
        <View style={styles.outerContainer}>
          <View style={styles.listContainer}>
            <View style={styles.subtitleContainer}>
              <Text style={styles.subtitle}>Ingredients</Text>
            </View>

            {selectedMeal.ingredients.map((ingredient) => (
              <View style={styles.listItem} key={ingredient}>
                <Text style={styles.text}>{ingredient}</Text>
              </View>
            ))}

            <View style={styles.subtitleContainer}>
              <Text style={styles.subtitle}>Steps</Text>
            </View>
            {selectedMeal.steps.map((step) => (
              <View style={styles.listItem} key={step}>
                <Text style={styles.text}>{step}</Text>
              </View>
            ))}
          </View>
        </View>
      </View>
    </ScrollView>
  )
}

export default MealDetailScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginBottom: 48,
  },
  image: {
    width: '90%',
    height: 350,
    borderRadius: 10,
    marginHorizontal: 'auto',
  },
  title: {
    fontWeight: 'bold',
    fontSize: 24,
    margin: 8,
    textAlign: 'center',
  },
  detailText: {
    color: 'white'
  },
  subtitleContainer: {
    padding: 6,
    marginHorizontal: 4,
    borderBottomColor: '#e2b497',
    borderBottomWidth: 2,
  },
  subtitle: {
    color: '#e2b497',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  listItem: {
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginVertical: 4,
    backgroundColor: '#e2b497',
    fontSize: 16,
  },
  outerContainer: {
    alignItems: 'center',
  },
  listContainer: {
    width: '80%',
  },
  text: {
    textAlign: 'center',
  }
})
