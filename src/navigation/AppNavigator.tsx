import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import HomeScreen from '../screens/HomeScreen';
import LoginScreen from '../screens/LoginScreen';
import AuthScreen from '../screens/AuthScreen';
import AssessmentListScreen from '../screens/AssessmentListScreen';
import AssessmentScreen from '../screens/AssessmentScreen';
import PaymentScreen from '../screens/PaymentScreen';
import ReportScreen from '../screens/ReportScreen';
import ProfileScreen from '../screens/ProfileScreen';
import MemberScreen from '../screens/MemberScreen';

export type RootStackParamList = {
  Home: undefined;
  Login: undefined;
  Auth: undefined;
  AssessmentList: undefined;
  Assessment: { assessmentId: string };
  Payment: { amount: number; assessmentName: string };
  Report: { reportId: string };
  Profile: undefined;
  Member: undefined;
};

const Stack = createStackNavigator<RootStackParamList>();

const AppNavigator: React.FC = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: {
            backgroundColor: '#4A90E2',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: '心理测评系统' }} />
        <Stack.Screen name="Login" component={LoginScreen} options={{ title: '登录/注册' }} />
        <Stack.Screen name="Auth" component={AuthScreen} options={{ title: '实名认证' }} />
        <Stack.Screen name="AssessmentList" component={AssessmentListScreen} options={{ title: '选择测评' }} />
        <Stack.Screen name="Assessment" component={AssessmentScreen} options={{ title: '开始测评' }} />
        <Stack.Screen name="Payment" component={PaymentScreen} options={{ title: '确认订单' }} />
        <Stack.Screen name="Report" component={ReportScreen} options={{ title: '测评报告' }} />
        <Stack.Screen name="Profile" component={ProfileScreen} options={{ title: '个人中心' }} />
        <Stack.Screen name="Member" component={MemberScreen} options={{ title: '会员中心' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
