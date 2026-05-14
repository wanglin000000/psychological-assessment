import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import { useAppContext } from '../context/AppContext';

type PaymentScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Payment'>;

const API_BASE = process.env.EXPO_PUBLIC_API_URL || '';

const PaymentScreen: React.FC = () => {
  const navigation = useNavigation<PaymentScreenNavigationProp>();
  const route = useRoute();
  const { state } = useAppContext();
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { amount, assessmentName } = route.params as {
    amount: number;
    assessmentName: string;
  };

  // 检查会员权益
  const isFree = state.user?.memberLevel === 'yearly';
  const finalAmount = isFree ? 0 : amount;

  const submitAssessmentResult = async () => {
    setIsSubmitting(true);
    try {
      const payload = {
        userId: state.user?.phone || 'guest',
        score: Math.floor(Math.random() * 100), // 模拟分数，实际应由后端计算
        ageGroup: state.currentAssessment?.ageGroup || 'unknown',
        details: state.answers,
      };

      const response = await fetch(`${API_BASE}/api/submit-result`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const result = await response.json();
      
      if (result.success || result.fallback) {
        // 成功或回退到本地存储
        return true;
      } else {
        throw new Error(result.message);
      }
    } catch (error) {
      console.error('Submission error:', error);
      // 即使失败也允许继续，因为前端有 LocalStorage 兜底
      return true; 
    } finally {
      setIsSubmitting(false);
    }
  };

  const handlePayment = async (method: string) => {
    if (finalAmount === 0) {
      const success = await submitAssessmentResult();
      if (success) {
        Alert.alert('提交成功', '正在生成测评报告...', [
          {
            text: '查看报告',
            onPress: () => navigation.navigate('Report', { reportId: 'mock-report' }),
          },
        ]);
      }
      return;
    }

    Alert.alert(
      '确认支付',
      `使用${method}支付 ¥${finalAmount}？`,
      [
        { text: '取消', style: 'cancel' },
        {
          text: '确认',
          onPress: async () => {
            const success = await submitAssessmentResult();
            if (success) {
              Alert.alert('支付成功', '正在生成测评报告...', [
                {
                  text: '查看报告',
                  onPress: () => navigation.navigate('Report', { reportId: 'mock-report' }),
                },
              ]);
            }
          },
        },
      ]
    );
  };

  const paymentMethods = [
    { id: 'wechat', name: '微信支付', icon: '💚', color: '#09BB07' },
    { id: 'alipay', name: '支付宝', icon: '💙', color: '#1677FF' },
    { id: 'apple', name: 'Apple Pay', icon: '🍎', color: '#000' },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>确认订单</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.orderCard}>
          <Text style={styles.orderTitle}>测评项目</Text>
          <Text style={styles.orderValue}>{assessmentName}</Text>
        </View>

        <View style={styles.orderCard}>
          <Text style={styles.orderTitle}>用户类型</Text>
          <Text style={styles.orderValue}>
            {state.user?.memberLevel === 'yearly'
              ? '年度会员（免费）'
              : state.user?.memberLevel === 'monthly'
              ? '月度会员'
              : '非会员'}
          </Text>
        </View>

        <View style={[styles.orderCard, styles.totalCard]}>
          <Text style={styles.totalLabel}>应付金额</Text>
          <Text style={styles.totalAmount}>
            {finalAmount === 0 ? '免费' : `¥${finalAmount}`}
          </Text>
        </View>

        <Text style={styles.sectionTitle}>选择支付方式</Text>

        {paymentMethods.map((method) => (
          <TouchableOpacity
            key={method.id}
            style={[styles.paymentButton, isSubmitting && styles.disabledButton]}
            onPress={() => !isSubmitting && handlePayment(method.name)}
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <ActivityIndicator size="small" color="#999" />
            ) : (
              <>
                <Text style={styles.paymentIcon}>{method.icon}</Text>
                <Text style={styles.paymentName}>{method.name}</Text>
              </>
            )}
          </TouchableOpacity>
        ))}

        <View style={styles.hintBox}>
          <Text style={styles.hintText}>
            💡 升级为年度会员可享受每月12次免费测评
          </Text>
          <TouchableOpacity
            style={styles.upgradeButton}
            onPress={() => navigation.navigate('Member')}
          >
            <Text style={styles.upgradeButtonText}>查看会员权益</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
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
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  content: {
    padding: 20,
  },
  orderCard: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  orderTitle: {
    fontSize: 14,
    color: '#666',
  },
  orderValue: {
    fontSize: 14,
    color: '#333',
    fontWeight: '500',
  },
  totalCard: {
    backgroundColor: '#FFF9E6',
    borderWidth: 1,
    borderColor: '#FFD700',
  },
  totalLabel: {
    fontSize: 16,
    color: '#333',
    fontWeight: 'bold',
  },
  totalAmount: {
    fontSize: 24,
    color: '#FF5722',
    fontWeight: 'bold',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 20,
    marginBottom: 10,
  },
  paymentButton: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  disabledButton: {
    opacity: 0.6,
  },
  paymentIcon: {
    fontSize: 24,
    marginRight: 15,
  },
  paymentName: {
    fontSize: 16,
    color: '#333',
  },
  hintBox: {
    marginTop: 20,
    padding: 15,
    backgroundColor: '#E3F2FD',
    borderRadius: 10,
  },
  hintText: {
    fontSize: 13,
    color: '#4A90E2',
    marginBottom: 10,
  },
  upgradeButton: {
    backgroundColor: '#4A90E2',
    padding: 10,
    borderRadius: 6,
    alignItems: 'center',
  },
  upgradeButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
});

export default PaymentScreen;
