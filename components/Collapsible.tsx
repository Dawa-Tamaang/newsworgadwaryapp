<<<<<<< HEAD
<<<<<<< HEAD
import Ionicons from '@expo/vector-icons/Ionicons';
import { PropsWithChildren, useState } from 'react';
import { StyleSheet, TouchableOpacity, useColorScheme } from 'react-native';

import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { Colors } from '@/constants/Colors';
=======
=======
import Ionicons from '@expo/vector-icons/Ionicons';
>>>>>>> 04d5cbf (latest update)
import { PropsWithChildren, useState } from 'react';
import { StyleSheet, TouchableOpacity, useColorScheme } from 'react-native';

import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { Colors } from '@/constants/Colors';
<<<<<<< HEAD
import { useColorScheme } from '@/hooks/useColorScheme';
>>>>>>> b570b0e (Initial commit)
=======
>>>>>>> 04d5cbf (latest update)

export function Collapsible({ children, title }: PropsWithChildren & { title: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const theme = useColorScheme() ?? 'light';

  return (
    <ThemedView>
      <TouchableOpacity
        style={styles.heading}
        onPress={() => setIsOpen((value) => !value)}
        activeOpacity={0.8}>
<<<<<<< HEAD
<<<<<<< HEAD
        <Ionicons
          name={isOpen ? 'chevron-down' : 'chevron-forward-outline'}
          size={18}
          color={theme === 'light' ? Colors.light.icon : Colors.dark.icon}
        />
=======
        <IconSymbol
          name="chevron.right"
=======
        <Ionicons
          name={isOpen ? 'chevron-down' : 'chevron-forward-outline'}
>>>>>>> 04d5cbf (latest update)
          size={18}
          color={theme === 'light' ? Colors.light.icon : Colors.dark.icon}
        />
<<<<<<< HEAD

>>>>>>> b570b0e (Initial commit)
=======
>>>>>>> 04d5cbf (latest update)
        <ThemedText type="defaultSemiBold">{title}</ThemedText>
      </TouchableOpacity>
      {isOpen && <ThemedView style={styles.content}>{children}</ThemedView>}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  heading: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  content: {
    marginTop: 6,
    marginLeft: 24,
  },
});
