import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ChatStackParamList } from '../../../router/ChatStackNavigator';
import { ChatItem } from './useChatList';

type ChatListNavigationProp = NativeStackNavigationProp<
  ChatStackParamList,
  'ChatList'
>;

export const useChatListHandlers = () => {
  const navigation = useNavigation<ChatListNavigationProp>();

  const handleChatPress = (chat: ChatItem) => {
    navigation.navigate('Chat', { order: chat.order });
  };

  return {
    handleChatPress,
  };
};
