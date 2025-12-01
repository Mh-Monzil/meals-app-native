import { FlatList, View } from 'react-native'
import CategoryGridTile from '../components/CategoryGridTile'
import { CATEGORIES } from '../data/dummy-data'

const CategoriesScreen = ({ navigation }) => {

  const renderCategoryItem = ({ item }) => {

    function onPressHandler() {
      navigation.navigate('MealsOverview', {
        categoryId: item.id,
      })
    }

    return (
      <CategoryGridTile
        title={item.title}
        color={item.color}
        onPress={onPressHandler}
      />
    )
  }

  return (
    <View>
      <FlatList
        data={CATEGORIES}
        keyExtractor={(item) => item.id}
        renderItem={renderCategoryItem}
        numColumns={2}
      />
    </View>
  )
}

export default CategoriesScreen