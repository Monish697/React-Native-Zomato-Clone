import { Redirect, useLocalSearchParams } from "expo-router";

export default function RestaurantRedirect() {
  const { id } = useLocalSearchParams();
  
  // Redirect deep link foodapp://restaurant/123 to the nested structure
  return <Redirect href={`/(app)/(tabs)/home/restaurant/${id}`} />;
}
