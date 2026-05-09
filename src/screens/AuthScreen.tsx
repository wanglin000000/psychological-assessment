import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Image,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import { useAppContext } from '../context/AppContext';

type AuthScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Auth'>;

const AuthScreen: React.FC = () => {
  const navigation = useNavigation<AuthScreenNavigationProp>();
  const { state, dispatch } = useAppContext();
  const [step, setStep] = useState(1);
  const [isVerifying, setIsVerifying] = useState(false);

  const handleIdCardVerify = () => {
    setIsVerifying(true);
    // 模拟身份证验证
    setTimeout(() => {
      setIsVerifying(false);
      setStep(2);
      Alert.alert('验证成功', '身份证信息验证通过');
    }, 1500);
  };

  const handleFaceVerify = () => {
    setIsVerifying(true);
    // 模拟人脸识别
    setTimeout(() => {
      setIsVerifying(false);
      // 更新用户认证状态
      if (state.user) {
        dispatch({
          type: 'LOGIN',
          payload: { ...state.user, isVerified: true },
        });
      }
      Alert.alert('认证成功', '人脸验证通过，您现在可以查看测评报告', [
        {
          text: '确定',
          onPress: () => navigation.navigate('Home'),
        },
      ]);
    }, 2000);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>实名认证</Text>
        <Text style={styles.subtitle}>
          步骤 {step}/2 - {step === 1 ? '身份证验证' : '人脸采集'}
        </Text>
      </View>

      <View style={styles.content}>
        {step === 1 ? (
          <View style={styles.stepContainer}>
            <Text style={styles.stepTitle}>身份证验证</Text>
            <Text style={styles.stepDescription}>
              系统将验证您的身份信息，确保信息安全
            </Text>

            <View style={styles.infoBox}>
              <Text style={styles.infoLabel}>姓名：</Text>
              <Text style={styles.infoValue}>{state.user?.name}</Text>
            </View>
            <View style={styles.infoBox}>
              <Text style={styles.infoLabel}>身份证号：</Text>
              <Text style={styles.infoValue}>
                {state.user?.idCard.replace(/(\d{6})\d{8}(\d{4})/, '$1********$2')}
              </Text>
            </View>

            <TouchableOpacity
              style={[styles.button, isVerifying && styles.buttonDisabled]}
              onPress={handleIdCardVerify}
              disabled={isVerifying}
            >
              <Text style={styles.buttonText}>
                {isVerifying ? '验证中...' : '开始验证'}
              </Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.stepContainer}>
            <Text style={styles.stepTitle}>人脸采集</Text>
            <Text style={styles.stepDescription}>
              请正对摄像头，保持光线充足，用于后续报告查看验证
            </Text>

            <View style={styles.facePreview}>
              <Text style={styles.faceIcon}>📷</Text>
              <Text style={styles.faceHint}>点击进行人脸采集</Text>
            </View>

            <View style={styles.tipsBox}>
              <Text style={styles.tipsTitle}>注意事项：</Text>
              <Text style={styles.tipsItem}>• 请在光线充足的环境下进行</Text>
              <Text style={styles.tipsItem}>• 摘下帽子、墨镜等遮挡物</Text>
              <Text style={styles.tipsItem}>• 保持面部正对摄像头</Text>
            </View>

            <TouchableOpacity
              style={[styles.button, isVerifying && styles.buttonDisabled]}
              onPress={handleFaceVerify}
              disabled={isVerifying}
            >
              <Text style={styles.buttonText}>
                {isVerifying ? '识别中...' : '开始人脸识别'}
              </Text>
            </TouchableOpacity>
          </View>
        )}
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
  subtitle: {
    fontSize: 14,
    color: '#fff',
    marginTop: 5,
    opacity: 0.9,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  stepContainer: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  stepTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  stepDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 20,
    lineHeight: 22,
  },
  infoBox: {
    flexDirection: 'row',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  infoLabel: {
    fontSize: 14,
    color: '#666',
    width: 100,
  },
  infoValue: {
    fontSize: 14,
    color: '#333',
    flex: 1,
  },
  button: {
    backgroundColor: '#4A90E2',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 30,
  },
  buttonDisabled: {
    backgroundColor: '#ccc',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  facePreview: {
    height: 200,
    backgroundColor: '#f0f0f0',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  faceIcon: {
    fontSize: 60,
    marginBottom: 10,
  },
  faceHint: {
    fontSize: 14,
    color: '#999',
  },
  tipsBox: {
    backgroundColor: '#FFF9E6',
    padding: 15,
    borderRadius: 8,
    marginBottom: 20,
  },
  tipsTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#FF9800',
    marginBottom: 8,
  },
  tipsItem: {
    fontSize: 13,
    color: '#666',
    marginBottom: 5,
  },
});

export default AuthScreen;
