// Mock 数据 - 量表和测评题目

export interface Question {
  id: string;
  text: string;
  options: string[];
}

export interface Assessment {
  id: string;
  name: string;
  description: string;
  ageGroup: 'kindergarten' | 'primary' | 'middle' | 'high';
  duration: number; // 分钟
  questions: Question[];
  price: number;
}

export const assessments: Assessment[] = [
  {
    id: 'mht-primary',
    name: '小学生心理健康量表 (MHT)',
    description: '适用于小学3-6年级，评估学习焦虑、社交焦虑等8个维度',
    ageGroup: 'primary',
    duration: 15,
    price: 2,
    questions: [
      {
        id: 'q1',
        text: '考试前，我会感到紧张不安',
        options: ['是', '否'],
      },
      {
        id: 'q2',
        text: '我经常担心自己会做错事',
        options: ['是', '否'],
      },
      {
        id: 'q3',
        text: '我觉得同学们不喜欢我',
        options: ['是', '否'],
      },
      {
        id: 'q4',
        text: '我晚上睡觉时经常做噩梦',
        options: ['是', '否'],
      },
      {
        id: 'q5',
        text: '我对学习感到很厌烦',
        options: ['是', '否'],
      },
    ],
  },
  {
    id: 'masc-middle',
    name: '多维焦虑量表 (MASC)',
    description: '适用于10岁以上，评估身体症状、社交焦虑等4个因子',
    ageGroup: 'middle',
    duration: 20,
    price: 2,
    questions: [
      {
        id: 'q1',
        text: '我感到心跳加快或心慌',
        options: ['从不', '偶尔', '有时', '经常'],
      },
      {
        id: 'q2',
        text: '我担心在别人面前出丑',
        options: ['从不', '偶尔', '有时', '经常'],
      },
      {
        id: 'q3',
        text: '我很难集中注意力',
        options: ['从不', '偶尔', '有时', '经常'],
      },
      {
        id: 'q4',
        text: '我害怕独自一人',
        options: ['从不', '偶尔', '有时', '经常'],
      },
    ],
  },
  {
    id: 'scl90-high',
    name: 'SCL-90 儿童版',
    description: '适用于初中及以上，评估10个心理因子',
    ageGroup: 'high',
    duration: 25,
    price: 2,
    questions: [
      {
        id: 'q1',
        text: '我感到情绪低落',
        options: ['没有', '很轻', '中等', '偏重', '严重'],
      },
      {
        id: 'q2',
        text: '我对事物失去兴趣',
        options: ['没有', '很轻', '中等', '偏重', '严重'],
      },
      {
        id: 'q3',
        text: '我感到孤独',
        options: ['没有', '很轻', '中等', '偏重', '严重'],
      },
    ],
  },
];

// Mock 报告数据
export interface Report {
  id: string;
  assessmentId: string;
  assessmentName: string;
  date: string;
  duration: number;
  riskLevel: 'low' | 'medium' | 'high';
  dimensions: {
    name: string;
    score: number;
    maxScore: number;
  }[];
  suggestions: string[];
  resources: string[];
}

export const mockReport: Report = {
  id: 'report-001',
  assessmentId: 'mht-primary',
  assessmentName: '小学生心理健康量表 (MHT)',
  date: '2026-05-07',
  duration: 12,
  riskLevel: 'medium',
  dimensions: [
    { name: '学习焦虑', score: 6, maxScore: 10 },
    { name: '社交焦虑', score: 4, maxScore: 10 },
    { name: '孤独倾向', score: 3, maxScore: 10 },
    { name: '自责倾向', score: 5, maxScore: 10 },
    { name: '过敏倾向', score: 4, maxScore: 10 },
    { name: '身体症状', score: 3, maxScore: 10 },
    { name: '恐怖倾向', score: 2, maxScore: 10 },
    { name: '冲动倾向', score: 4, maxScore: 10 },
  ],
  suggestions: [
    '建议家长多与孩子沟通，了解其学习压力来源',
    '鼓励孩子参与集体活动，增强社交信心',
    '适当安排休息时间，避免过度学习',
    '如有需要，可咨询学校心理老师',
  ],
  resources: [
    '全国青少年心理援助热线：12355',
    '推荐阅读：《儿童心理学》',
    '亲子沟通技巧工作坊（每月第二个周末）',
  ],
};

// Mock 用户数据
export interface User {
  id: string;
  name: string;
  idCard: string;
  phone: string;
  city: string;
  school: string;
  grade: string;
  userType: 'student' | 'parent' | 'teacher';
  isVerified: boolean;
  memberLevel: 'free' | 'monthly' | 'yearly';
}

export const mockUser: User = {
  id: 'user-001',
  name: '张三',
  idCard: '110101201001011234',
  phone: '138****5678',
  city: '北京市',
  school: '北京市第一实验小学',
  grade: '五年级三班',
  userType: 'student',
  isVerified: false,
  memberLevel: 'free',
};
