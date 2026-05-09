import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { mockReport } from '../data/mockData';
import { useAppContext } from '../context/AppContext';

const ReportScreen: React.FC = () => {
  const { state } = useAppContext();
  const [isVerified, setIsVerified] = useState(state.user?.isVerified || false);

  const handleFaceVerify = () => {
    Alert.alert(
      '人脸验证',
      '请正对摄像头进行身份验证',
      [
        { text: '取消', style: 'cancel' },
        {
          text: '开始验证',
          onPress: () => {
            setTimeout(() => {
              setIsVerified(true);
              Alert.alert('验证成功', '您可以查看测评报告了');
            }, 1500);
          },
        },
      ]
    );
  };

  const getRiskLevelText = (level: string) => {
    switch (level) {
      case 'low':
        return { text: '低风险', color: '#4CAF50' };
      case 'medium':
        return { text: '中风险', color: '#FF9800' };
      case 'high':
        return { text: '高风险', color: '#F44336' };
      default:
        return { text: '未知', color: '#999' };
    }
  };

  const riskInfo = getRiskLevelText(mockReport.riskLevel);

  if (!isVerified) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>测评报告</Text>
        </View>
        <View style={styles.verifyContainer}>
          <Text style={styles.lockIcon}>🔒</Text>
          <Text style={styles.verifyTitle}>需要身份验证</Text>
          <Text style={styles.verifyText}>
            为保护您的隐私，查看报告前需要进行人脸认证
          </Text>
          <TouchableOpacity style={styles.verifyButton} onPress={handleFaceVerify}>
            <Text style={styles.verifyButtonText}>开始人脸验证</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>测评报告</Text>
        <Text style={styles.subtitle}>{mockReport.assessmentName}</Text>
      </View>

      <View style={styles.content}>
        {/* 概况 */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📋 测评概况</Text>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>测评时间</Text>
            <Text style={styles.infoValue}>{mockReport.date}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>用时</Text>
            <Text style={styles.infoValue}>{mockReport.duration}分钟</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>风险等级</Text>
            <Text style={[styles.riskBadge, { backgroundColor: riskInfo.color + '20' }]}>
              <Text style={[styles.riskText, { color: riskInfo.color }]}>
                {riskInfo.text}
              </Text>
            </Text>
          </View>
        </View>

        {/* 分维度得分 */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📊 分维度评估</Text>
          {mockReport.dimensions.map((dim, index) => {
            const percentage = (dim.score / dim.maxScore) * 100;
            return (
              <View key={index} style={styles.dimensionItem}>
                <View style={styles.dimensionHeader}>
                  <Text style={styles.dimensionName}>{dim.name}</Text>
                  <Text style={styles.dimensionScore}>
                    {dim.score}/{dim.maxScore}
                  </Text>
                </View>
                <View style={styles.progressBar}>
                  <View
                    style={[
                      styles.progressFill,
                      {
                        width: `${percentage}%`,
                        backgroundColor:
                          percentage > 70
                            ? '#F44336'
                            : percentage > 50
                            ? '#FF9800'
                            : '#4CAF50',
                      },
                    ]}
                  />
                </View>
              </View>
            );
          })}
        </View>

        {/* 建议 */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>💡 指导建议</Text>
          {mockReport.suggestions.map((suggestion, index) => (
            <View key={index} style={styles.suggestionItem}>
              <Text style={styles.suggestionBullet}>•</Text>
              <Text style={styles.suggestionText}>{suggestion}</Text>
            </View>
          ))}
        </View>

        {/* 资源推荐 */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📚 资源推荐</Text>
          {mockReport.resources.map((resource, index) => (
            <View key={index} style={styles.resourceItem}>
              <Text style={styles.resourceText}>{resource}</Text>
            </View>
          ))}
        </View>

        {/* 免责声明 */}
        <View style={styles.disclaimer}>
          <Text style={styles.disclaimerText}>
            ⚠️ 重要提示：本测评结果仅供参考，不作为医学诊断依据。
            如有严重心理困扰，请及时联系专业心理咨询师或医疗机构。
          </Text>
        </View>

        {/* 操作按钮 */}
        <View style={styles.actions}>
          <TouchableOpacity style={styles.actionButton}>
            <Text style={styles.actionButtonText}>分享报告</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.actionButton, styles.secondaryButton]}>
            <Text style={styles.secondaryButtonText}>返回首页</Text>
          </TouchableOpacity>
        </View>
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
  verifyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  lockIcon: {
    fontSize: 60,
    marginBottom: 20,
  },
  verifyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  verifyText: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginBottom: 30,
    lineHeight: 22,
  },
  verifyButton: {
    backgroundColor: '#4A90E2',
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 25,
  },
  verifyButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  content: {
    padding: 15,
  },
  section: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  infoLabel: {
    fontSize: 14,
    color: '#666',
  },
  infoValue: {
    fontSize: 14,
    color: '#333',
    fontWeight: '500',
  },
  riskBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  riskText: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  dimensionItem: {
    marginBottom: 15,
  },
  dimensionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  dimensionName: {
    fontSize: 14,
    color: '#333',
  },
  dimensionScore: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  progressBar: {
    height: 8,
    backgroundColor: '#f0f0f0',
    borderRadius: 4,
  },
  progressFill: {
    height: 8,
    borderRadius: 4,
  },
  suggestionItem: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  suggestionBullet: {
    fontSize: 14,
    color: '#4A90E2',
    marginRight: 8,
  },
  suggestionText: {
    flex: 1,
    fontSize: 14,
    color: '#666',
    lineHeight: 22,
  },
  resourceItem: {
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  resourceText: {
    fontSize: 14,
    color: '#4A90E2',
  },
  disclaimer: {
    backgroundColor: '#FFF3E0',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    borderLeftWidth: 4,
    borderLeftColor: '#FF9800',
  },
  disclaimerText: {
    fontSize: 12,
    color: '#E65100',
    lineHeight: 20,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  actionButton: {
    flex: 1,
    backgroundColor: '#4A90E2',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginHorizontal: 5,
  },
  actionButtonText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: 'bold',
  },
  secondaryButton: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#4A90E2',
  },
  secondaryButtonText: {
    color: '#4A90E2',
    fontSize: 15,
    fontWeight: 'bold',
  },
});

export default ReportScreen;
