import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import { assessments } from '../data/mockData';
import { useAppContext } from '../context/AppContext';

type AssessmentListScreenNavigationProp = StackNavigationProp<RootStackParamList, 'AssessmentList'>;

const AssessmentListScreen: React.FC = () => {
  const navigation = useNavigation<AssessmentListScreenNavigationProp>();
  const { state, dispatch } = useAppContext();

  const handleSelectAssessment = (assessment: any) => {
    dispatch({ type: 'SET_ASSESSMENT', payload: assessment });
    navigation.navigate('Assessment', { assessmentId: assessment.id });
  };

  const getAgeGroupText = (ageGroup: string) => {
    switch (ageGroup) {
      case 'kindergarten':
        return '幼儿园';
      case 'primary':
        return '小学';
      case 'middle':
        return '初中';
      case 'high':
        return '高中';
      default:
        return '';
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>选择测评量表</Text>
        <Text style={styles.subtitle}>
          系统将根据您的年龄段自动推荐合适的量表
        </Text>
      </View>

      <View style={styles.list}>
        {assessments.map((assessment) => (
          <TouchableOpacity
            key={assessment.id}
            style={styles.card}
            onPress={() => handleSelectAssessment(assessment)}
          >
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>{assessment.name}</Text>
              <View style={styles.badge}>
                <Text style={styles.badgeText}>
                  {getAgeGroupText(assessment.ageGroup)}
                </Text>
              </View>
            </View>

            <Text style={styles.description}>{assessment.description}</Text>

            <View style={styles.cardFooter}>
              <View style={styles.infoItem}>
                <Text style={styles.infoLabel}>预计时长</Text>
                <Text style={styles.infoValue}>{assessment.duration}分钟</Text>
              </View>
              <View style={styles.infoItem}>
                <Text style={styles.infoLabel}>题目数量</Text>
                <Text style={styles.infoValue}>{assessment.questions.length}题</Text>
              </View>
              <View style={styles.infoItem}>
                <Text style={styles.infoLabel}>费用</Text>
                <Text style={styles.priceText}>
                  {state.user?.memberLevel === 'yearly' ? '免费' : `¥${assessment.price}`}
                </Text>
              </View>
            </View>

            <TouchableOpacity
              style={styles.startButton}
              onPress={() => handleSelectAssessment(assessment)}
            >
              <Text style={styles.startButtonText}>开始测评</Text>
            </TouchableOpacity>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.hintBox}>
        <Text style={styles.hintTitle}>💡 测评说明</Text>
        <Text style={styles.hintText}>
          • 首次测评免费体验{'\n'}
          • 测评过程中可以暂停，支持断点续做{'\n'}
          • 请根据实际情况如实作答{'\n'}
          • 测评结果仅供参考，不作为诊断依据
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
  list: {
    padding: 15,
  },
  card: {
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
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    flex: 1,
  },
  badge: {
    backgroundColor: '#E3F2FD',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeText: {
    fontSize: 12,
    color: '#4A90E2',
  },
  description: {
    fontSize: 13,
    color: '#666',
    marginBottom: 15,
    lineHeight: 20,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  infoItem: {
    alignItems: 'center',
  },
  infoLabel: {
    fontSize: 12,
    color: '#999',
    marginBottom: 4,
  },
  infoValue: {
    fontSize: 14,
    color: '#333',
    fontWeight: '500',
  },
  priceText: {
    fontSize: 16,
    color: '#FF5722',
    fontWeight: 'bold',
  },
  startButton: {
    backgroundColor: '#4A90E2',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  startButtonText: {
    color: '#fff',
    fontSize: 15,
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

export default AssessmentListScreen;
