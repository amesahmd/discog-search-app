import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../types';

/**
 * Navigation prop types for each screen
 */
export type SearchScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'Search'
>;

export type DetailScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'Detail'
>;

export type SavedItemsScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'SavedItems'
>;

export type HistoryScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'History'
>;

/**
 * Route prop types for each screen
 */
export type DetailScreenRouteProp = RouteProp<RootStackParamList, 'Detail'>;

/**
 * Combined navigation and route prop types
 */
export type SearchScreenProps = {
  navigation: SearchScreenNavigationProp;
};

export type DetailScreenProps = {
  navigation: DetailScreenNavigationProp;
  route: DetailScreenRouteProp;
};

export type SavedItemsScreenProps = {
  navigation: SavedItemsScreenNavigationProp;
};

export type HistoryScreenProps = {
  navigation: HistoryScreenNavigationProp;
};
