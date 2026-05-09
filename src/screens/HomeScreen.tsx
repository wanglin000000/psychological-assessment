import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import { useAppContext } from '../context/AppContext';

type HomeScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Home'>;

const HomeScreen: React.FC = () => {
  const navigation = useNavigation<HomeScreenNavigationProp>();
  const { state } = useAppContext();

  const menuItems = [
    {
      id: 'assessment',
      title: '开始测评',
      description: '选择适合的心理量表',
      icon: '📝',
      screen: state.isAuthenticated ? 'AssessmentList' : 'Login',
      color: '#4A90E2',
    },
    {
      id: 'report',
      title: '查看报告',
      description: '查看历史测评结果',
      icon: '📊',
      screen: 'Report',
      color: '#50C878',
    },
    {
      id: 'member',
      title: '会员中心',
      description: '享受更多权益',
      icon: '⭐',
      screen: 'Member',
      color: '#FFD700',
    },
    {
      id: 'profile',
      title: '个人中心',
      description: '管理个人信息',
      icon: '👤',
      screen: 'Profile',
      color: '#9B59B6',
    },
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.welcomeText}>
          欢迎，{state.user?.name || '同学'}
        </Text>
        <Text style={styles.subtitle}>
          关注心理健康，快乐成长
        </Text>
      </View>

      <View style={styles.menuGrid}>
        {menuItems.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={[styles.menuCard, { borderLeftColor: item.color }]}
            onPress={() => navigation.navigate(item.screen as any)}
          >
            <Text style={styles.menuIcon}>{item.icon}</Text>
            <View style={styles.menuContent}>
              <Text style={styles.menuTitle}>{item.title}</Text>
              <Text style={styles.menuDescription}>{item.description}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>💡 温馨提示</Text>
        <Text style={styles.infoText}>
          • 本测评仅供参考，不作为诊断依据{'\n'}
          • 首次测评免费体验{'\n'}
          • 测评结果需要人脸认证后查看{'\n'}
          • 如有心理困扰，请拨打援助热线：12355
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#4A90E2',
    padding: 20,
    paddingTop: 40,
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  subtitle: {
    fontSize: 14,
    color: '#fff',
    marginTop: 5,
    opacity: 0.9,
  },
  menuGrid: {
    padding: 15,
  },
  menuCard: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
    borderLeftWidth: 4,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  menuIcon: {
    fontSize: 32,
    marginRight: 15,
  },
  menuContent: {
    flex: 1,
  },
  menuTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  menuDescription: {
    fontSize: 12,
    color: '#666',
    marginTop: 3,
  },
  infoCard: {
    margin: 15,
    padding: 15,
    backgroundColor: '#fff',
    borderRadius: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#FF9800',
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  infoText: {
    fontSize: 13,
    color: '#666',
    lineHeight: 22,
  },
});

export default HomeScreen;
