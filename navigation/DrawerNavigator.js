import React from 'react';
import { createDrawerNavigator, DrawerContentScrollView } from '@react-navigation/drawer';
import { Text, View, TouchableOpacity, StyleSheet } from 'react-native';
import BottomTabNavigator from './BottomTabNavigator';

const Drawer = createDrawerNavigator();

const DrawerNavigator = () => {
  return (
    <Drawer.Navigator
      screenOptions={{
        headerShown: true,
        headerStyle: {
          backgroundColor: '#007AFF',
        },
        headerTintColor: '#FFFFFF',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
        drawerActiveTintColor: '#007AFF',
        drawerInactiveTintColor: '#8E8E93',
        drawerStyle: {
          backgroundColor: '#FFFFFF',
        },
      }}
      drawerContent={(props) => {
        return (
          <DrawerContentScrollView {...props} contentContainerStyle={styles.drawerContent}>
            <View style={styles.drawerHeader}>
              <Text style={styles.drawerHeaderText}>Menu</Text>
            </View>
            <TouchableOpacity
              style={styles.drawerItem}
              onPress={() => {
                props.navigation.navigate('MainTabs', { screen: 'Home' });
                props.navigation.closeDrawer();
              }}
            >
              <Text style={styles.drawerIcon}>🏠</Text>
              <Text style={styles.drawerLabel}>Home</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.drawerItem}
              onPress={() => {
                props.navigation.navigate('MainTabs', { screen: 'Profile' });
                props.navigation.closeDrawer();
              }}
            >
              <Text style={styles.drawerIcon}>👤</Text>
              <Text style={styles.drawerLabel}>Profile</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.drawerItem}
              onPress={() => {
                props.navigation.navigate('MainTabs', { screen: 'Notifications' });
                props.navigation.closeDrawer();
              }}
            >
              <Text style={styles.drawerIcon}>🔔</Text>
              <Text style={styles.drawerLabel}>Notifications</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.drawerItem}
              onPress={() => {
                props.navigation.navigate('MainTabs', { screen: 'Settings' });
                props.navigation.closeDrawer();
              }}
            >
              <Text style={styles.drawerIcon}>⚙️</Text>
              <Text style={styles.drawerLabel}>Settings</Text>
            </TouchableOpacity>
          </DrawerContentScrollView>
        );
      }}
    >
      <Drawer.Screen
        name="MainTabs"
        component={BottomTabNavigator}
        options={{
          title: 'Home',
        }}
      />
    </Drawer.Navigator>
  );
};

const styles = StyleSheet.create({
  drawerContent: {
    paddingTop: 20,
  },
  drawerHeader: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5EA',
  },
  drawerHeaderText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  drawerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    paddingLeft: 20,
  },
  drawerIcon: {
    fontSize: 24,
    marginRight: 15,
  },
  drawerLabel: {
    fontSize: 16,
    color: '#333',
  },
});

export default DrawerNavigator;

