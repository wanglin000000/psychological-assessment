import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import { useAppContext } from '../context/AppContext';
import { mockUser } from '../data/mockData';

type LoginScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Login'>;

const LoginScreen: React.FC = () => {
  const navigation = useNavigation<LoginScreenNavigationProp>();
  const { dispatch } = useAppContext();
  
  const [formData, setFormData] = useState({
    name: '',
    idCard: '',
    phone: '',
    city: '',
    school: '',
    grade: '',
    userType: 'student' as 'student' | 'parent' | 'teacher',
  });

  const handleRegister = () => {
    // 简单验证
    if (!formData.name || !formData.idCard || !formData.phone) {
      Alert.alert('提示', '请填写必填项（姓名、身份证号、手机号）');
      return;
    }

    // 模拟注册成功，使用 Mock 用户数据
    const newUser = {
      ...mockUser,
      name: formData.name,
      idCard: formData.idCard,
      phone: formData.phone,
      city: formData.city || '北京市',
      school: formData.school || '未填写',
      grade: formData.grade || '未填写',
      userType: formData.userType,
    };

    dispatch({ type: 'LOGIN', payload: newUser });
    Alert.alert('注册成功', '欢迎加入心理测评系统！', [
      {
        text: '确定',
        onPress: () => navigation.navigate('Auth'),
      },
    ]);
  };

  const userTypes = [
    { value: 'student', label: '学生' },
    { value: 'parent', label: '家长' },
    { value: 'teacher', label: '教师' },
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>用户注册</Text>
        <Text style={styles.subtitle}>请填写以下信息完成注册</Text>
      </View>

      <View style={styles.form}>
        <Text style={styles.label}>用户类型 *</Text>
        <View style={styles.radioGroup}>
          {userTypes.map((type) => (
            <TouchableOpacity
              key={type.value}
              style={[
                styles.radioButton,
                formData.userType === type.value && styles.radioButtonActive,
              ]}
              onPress={() => setFormData({ ...formData, userType: type.value as any })}
            >
              <Text
                style={[
                  styles.radioLabel,
                  formData.userType === type.value && styles.radioLabelActive,
                ]}
              >
                {type.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.label}>姓名 *</Text>
        <TextInput
          style={styles.input}
          placeholder="请输入真实姓名"
          value={formData.name}
          onChangeText={(text) => setFormData({ ...formData, name: text })}
        />

        <Text style={styles.label}>身份证号 *</Text>
        <TextInput
          style={styles.input}
          placeholder="请输入18位身份证号"
          value={formData.idCard}
          onChangeText={(text) => setFormData({ ...formData, idCard: text })}
          maxLength={18}
        />

        <Text style={styles.label}>手机号 *</Text>
        <TextInput
          style={styles.input}
          placeholder="请输入手机号"
          value={formData.phone}
          onChangeText={(text) => setFormData({ ...formData, phone: text })}
          keyboardType="phone-pad"
          maxLength={11}
        />

        <Text style={styles.label}>所在城市</Text>
        <TextInput
          style={styles.input}
          placeholder="例如：北京市"
          value={formData.city}
          onChangeText={(text) => setFormData({ ...formData, city: text })}
        />

        <Text style={styles.label}>学校名称</Text>
        <TextInput
          style={styles.input}
          placeholder="请输入学校全称"
          value={formData.school}
          onChangeText={(text) => setFormData({ ...formData, school: text })}
        />

        <Text style={styles.label}>年级与班级</Text>
        <TextInput
          style={styles.input}
          placeholder="例如：五年级三班"
          value={formData.grade}
          onChangeText={(text) => setFormData({ ...formData, grade: text })}
        />

        <TouchableOpacity style={styles.submitButton} onPress={handleRegister}>
          <Text style={styles.submitButtonText}>下一步：实名认证</Text>
        </TouchableOpacity>

        <Text style={styles.hint}>
          * 为必填项，所有信息将严格保密，仅用于身份验证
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
  form: {
    padding: 20,
  },
  label: {
    fontSize: 14,
    color: '#333',
    marginBottom: 8,
    marginTop: 15,
    fontWeight: '500',
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  radioGroup: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 10,
  },
  radioButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  radioButtonActive: {
    backgroundColor: '#4A90E2',
    borderColor: '#4A90E2',
  },
  radioLabel: {
    color: '#666',
  },
  radioLabelActive: {
    color: '#fff',
  },
  submitButton: {
    backgroundColor: '#4A90E2',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 30,
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  hint: {
    fontSize: 12,
    color: '#999',
    marginTop: 15,
    textAlign: 'center',
  },
});

export default LoginScreen;
