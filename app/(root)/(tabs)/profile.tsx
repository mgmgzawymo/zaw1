
import { useAuth, useUser } from "@clerk/expo";
import { router } from "expo-router";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Toast from "react-native-toast-message";

const Profile = () => {
  const { signOut } = useAuth();
  const { user } = useUser();

  const handleSignOut = async () => {
    try {
      await signOut();
      router.replace("/sign-in");
    } catch (error) {
      Toast.show({
        type: "error",
        text1: "Sign out failed",
        text2: error instanceof Error ? error.message : "An unknown error occurred",
      });
    }
  };

  return (
    <SafeAreaView>
      <View>
        <Text>{user?.fullName}</Text>
        <TouchableOpacity onPress={handleSignOut}
          className="flex-row items-center justify-center gap-2 py-4 m-4 bg-red-500 border border-red-100 rounded-2xl">
          <Text className="font-extrabold text-white text-md">Sign Out</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default Profile;
