import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useAppContext } from '../context/AppContext';

const MemberScreen: React.FC = () => {
  const { state } = useAppContext();

  const memberLevels = [
    {
      id: 'free',
      name: '普通会员',
      price: '免费',
      color: '#9E9E9E',
      benefits: [
        '首次测评免费',
        '后续测评 ¥2/次',
        '查看最近1次报告',
        '基础人脸认证',
      ],
    },
    {
      id: 'monthly',
      name: '月度会员',
      price: '¥19.9/月',
      color: '#4A90E2',
      benefits: [
        '测评 ¥1/次',
        '无限次查看报告',
        '查看最近12次报告',
        '每月1次专家咨询',
        '优先体验新量表',
      ],
      popular: false,
    },
    {
      id: 'yearly',
      name: '年度会员',
      price: '¥199/年',
      color: '#FFD700',
      benefits: [
        '每月12次免费测评',
        '无限次查看报告',
        '查看3年内全部报告',
        '每月3次专家咨询',
        '个性化成长建议',
        '家长课堂视频课程',
        '线下活动优先报名',
      ],
      popular: true,
    },
  ];

  const handlePurchase = (level: string) => {
    Alert.alert(
      '确认购买',
      `确定要购买${level === 'monthly' ? '月度会员' : '年度会员'}吗？`,
      [
        { text: '取消', style: 'cancel' },
        {
          text: '确认',
          onPress: () => {
            Alert.alert('支付成功', '会员权益已生效！');
          },
        },
      ]
    );
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>会员中心</Text>
        <Text style={styles.subtitle}>选择适合您的会员方案</Text>
      </View>

      <View style={styles.currentStatus}>
        <Text style={styles.statusLabel}>当前会员</Text>
        <Text style={styles.statusValue}>
          {state.user?.memberLevel === 'yearly'
            ? '年度会员'
            : state.user?.memberLevel === 'monthly'
            ? '月度会员'
            : '普通会员'}
        </Text>
      </View>

      <View style={styles.plansContainer}>
        {memberLevels.map((level) => (
          <View
            key={level.id}
            style={[
              styles.planCard,
              level.popular && styles.popularCard,
              state.user?.memberLevel === level.id && styles.currentPlanCard,
            ]}
          >
            {level.popular && <View style={styles.popularBadge}><Text style={styles.popularBadgeText}>推荐</Text></View>}
            
            <View style={styles.planHeader}>
              <Text style={[styles.planName, { color: level.color }]}>
                {level.name}
              </Text>
              <Text style={styles.planPrice}>{level.price}</Text>
            </View>

            <View style={styles.benefitsList}>
              {level.benefits.map((benefit, index) => (
                <View key={index} style={styles.benefitItem}>
                  <Text style={styles.benefitIcon}>✓</Text>
                  <Text style={styles.benefitText}>{benefit}</Text>
                </View>
              ))}
            </View>

            {state.user?.memberLevel !== level.id && level.id !== 'free' && (
              <TouchableOpacity
                style={[styles.purchaseButton, { backgroundColor: level.color }]}
                onPress={() => handlePurchase(level.id)}
              >
                <Text style={styles.purchaseButtonText}>立即开通</Text>
              </TouchableOpacity>
            )}

            {state.user?.memberLevel === level.id && (
              <View style={styles.currentBadge}>
                <Text style={styles.currentBadgeText}>当前套餐</Text>
              </View>
            )}
          </View>
        ))}
      </View>

      <View style={styles.hintBox}>
        <Text style={styles.hintTitle}>💡 会员说明</Text>
        <Text style={styles.hintText}>
          • 会员权益自购买之日起生效{'\n'}
          • 支持微信、支付宝、Apple Pay支付{'\n'}
          • 会员到期后可续费或降级{'\n'}
          • 如有问题请联系客服：400-xxx-xxxx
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
  title: {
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
  currentStatus: {
    backgroundColor: '#fff',
    margin: 15,
    padding: 15,
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statusLabel: {
    fontSize: 14,
    color: '#666',
  },
  statusValue: {
    fontSize: 16,
    color: '#4A90E2',
    fontWeight: 'bold',
  },
  plansContainer: {
    padding: 15,
  },
  planCard: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 20,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    position: 'relative',
  },
  popularCard: {
    borderWidth: 2,
    borderColor: '#FFD700',
  },
  currentPlanCard: {
    borderWidth: 2,
    borderColor: '#4CAF50',
  },
  popularBadge: {
    position: 'absolute',
    top: -10,
    right: 15,
    backgroundColor: '#FFD700',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  popularBadgeText: {
    fontSize: 12,
    color: '#fff',
    fontWeight: 'bold',
  },
  planHeader: {
    marginBottom: 15,
  },
  planName: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  planPrice: {
    fontSize: 24,
    color: '#333',
    fontWeight: 'bold',
  },
  benefitsList: {
    marginBottom: 15,
  },
  benefitItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
  },
  benefitIcon: {
    fontSize: 16,
    color: '#4CAF50',
    marginRight: 10,
    fontWeight: 'bold',
  },
  benefitText: {
    fontSize: 14,
    color: '#666',
    flex: 1,
  },
  purchaseButton: {
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  purchaseButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  currentBadge: {
    backgroundColor: '#E8F5E9',
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  currentBadgeText: {
    color: '#4CAF50',
    fontSize: 14,
    fontWeight: 'bold',
  },
  hintBox: {
    margin: 15,
    padding: 15,
    backgroundColor: '#fff',
    borderRadius: 10,
  },
  hintTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  hintText: {
    fontSize: 13,
    color: '#666',
    lineHeight: 22,
  },
});

export default MemberScreen;
