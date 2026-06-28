import { initDb, getDb, saveDb } from './database';

const teachers = [
  {
    id: 'teacher_1',
    name: '张明',
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20male%20teacher%20portrait%20asian&image_size=square',
    coverImage: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20classroom%20mathematics%20education&image_size=landscape_4_3',
    subjects: ['数学', '物理'],
    degree: '硕士',
    age: 35,
    teachingYears: 10,
    studentsCount: 200,
    avgScoreImprovement: 25,
    positiveRate: 98,
    rating: 4.9,
    description: '毕业于清华大学数学系，拥有10年高中数学教学经验。擅长将复杂的数学概念转化为易懂的讲解，注重培养学生的逻辑思维能力。',
    tags: ['逻辑思维', '解题技巧', '耐心细致'],
    reviews: [
      { id: 'r1', studentName: '李小明', avatar: '', rating: 5, comment: '张老师讲解清晰，孩子成绩提升明显！' },
      { id: 'r2', studentName: '王小红', avatar: '', rating: 5, comment: '老师很有耐心，知识点讲解透彻。' },
    ],
    studentCases: [
      { id: 'c1', studentName: '赵同学', subject: '数学', improvement: 35, rating: 5, comment: '从90分提升到125分', scoreBefore: 90, scoreAfter: 125, avatar: '' },
    ],
  },
  {
    id: 'teacher_2',
    name: '李华',
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20female%20teacher%20portrait%20asian&image_size=square',
    coverImage: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20classroom%20chinese%20literature&image_size=landscape_4_3',
    subjects: ['语文', '历史'],
    degree: '博士',
    age: 42,
    teachingYears: 15,
    studentsCount: 300,
    avgScoreImprovement: 20,
    positiveRate: 96,
    rating: 4.8,
    description: '北京大学中文系博士，深耕语文教育15年。致力于培养学生的文学素养和写作能力，课堂氛围生动有趣。',
    tags: ['文学素养', '写作提升', '课堂活跃'],
    reviews: [
      { id: 'r3', studentName: '刘小芳', avatar: '', rating: 5, comment: '语文课变得有趣了！' },
    ],
    studentCases: [
      { id: 'c2', studentName: '孙同学', subject: '语文', improvement: 28, rating: 5, comment: '作文水平大幅提升', scoreBefore: 85, scoreAfter: 113, avatar: '' },
    ],
  },
  {
    id: 'teacher_3',
    name: '王芳',
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20female%20science%20teacher%20portrait%20asian&image_size=square',
    coverImage: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=chemistry%20laboratory%20education&image_size=landscape_4_3',
    subjects: ['化学', '生物'],
    degree: '硕士',
    age: 32,
    teachingYears: 8,
    studentsCount: 150,
    avgScoreImprovement: 22,
    positiveRate: 97,
    rating: 4.8,
    description: '华东师范大学生物系硕士，擅长理科实验教学。注重培养学生的科学思维和动手能力。',
    tags: ['实验教学', '科学思维', '亲和力强'],
    reviews: [
      { id: 'r4', studentName: '周小伟', avatar: '', rating: 5, comment: '实验课非常有趣！' },
    ],
    studentCases: [
      { id: 'c3', studentName: '吴同学', subject: '化学', improvement: 30, rating: 5, comment: '化学成绩进步很快', scoreBefore: 80, scoreAfter: 110, avatar: '' },
    ],
  },
  {
    id: 'teacher_4',
    name: '陈强',
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20male%20english%20teacher%20portrait%20asian&image_size=square',
    coverImage: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=english%20language%20classroom&image_size=landscape_4_3',
    subjects: ['英语'],
    degree: '学士',
    age: 28,
    teachingYears: 5,
    studentsCount: 180,
    avgScoreImprovement: 28,
    positiveRate: 95,
    rating: 4.7,
    description: '上海外国语大学毕业，持有TESOL证书。教学风格活泼，善于激发学生学习英语的兴趣。',
    tags: ['口语提升', '语法精讲', '教学活泼'],
    reviews: [
      { id: 'r5', studentName: '郑小美', avatar: '', rating: 5, comment: '英语口语进步很大！' },
    ],
    studentCases: [
      { id: 'c4', studentName: '冯同学', subject: '英语', improvement: 32, rating: 5, comment: '从100分提升到132分', scoreBefore: 100, scoreAfter: 132, avatar: '' },
    ],
  },
  {
    id: 'teacher_5',
    name: '赵敏',
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20female%20economics%20teacher%20portrait%20asian&image_size=square',
    coverImage: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=business%20education%20classroom&image_size=landscape_4_3',
    subjects: ['经济', '商务'],
    degree: '硕士',
    age: 38,
    teachingYears: 12,
    studentsCount: 250,
    avgScoreImprovement: 24,
    positiveRate: 96,
    rating: 4.8,
    description: '复旦大学经济学硕士，曾任职于知名金融机构。将实际案例融入教学，让学生学以致用。',
    tags: ['案例教学', '实战经验', '深入浅出'],
    reviews: [
      { id: 'r6', studentName: '黄小丽', avatar: '', rating: 5, comment: '老师的案例分析很有帮助！' },
    ],
    studentCases: [
      { id: 'c5', studentName: '许同学', subject: '经济', improvement: 26, rating: 5, comment: '经济成绩稳步提升', scoreBefore: 95, scoreAfter: 121, avatar: '' },
    ],
  },
];

const generateStudentData = () => {
  const studentList = [];
  const names = ['林晓', '张婷', '王浩', '陈燕', '刘洋', '赵鹏', '周静', '吴涛', '郑琳', '孙杰'];
  const subjects = ['数学', '中文', '经济', '物理', '化学'];
  
  for (let i = 0; i < 50; i++) {
    const name = names[i % names.length] + (Math.floor(i / names.length) + 1);
    const subject = subjects[i % subjects.length];
    const grade = ['高一', '高二', '高三'][i % 3];
    
    studentList.push({
      id: `student_${i + 1}`,
      name,
      grade,
      avatar: '',
      avatarColor: ['bg-blue-500', 'bg-green-500', 'bg-purple-500', 'bg-red-500', 'bg-orange-500'][i % 5],
      subjects: [subject],
      currentTeacher: teachers[i % teachers.length].name,
      totalClasses: 12 + Math.floor(Math.random() * 20),
      completedClasses: Math.floor(Math.random() * 15),
      avgScore: 70 + Math.floor(Math.random() * 30),
      recentScore: 75 + Math.floor(Math.random() * 25),
      attendanceRate: 80 + Math.floor(Math.random() * 20),
      classRecords: [],
      examRecords: [],
    });
  }
  
  return studentList;
};

const students = generateStudentData();

const initData = async () => {
  await initDb();
  const db = getDb();
  
  db.exec('DELETE FROM teachers');
  db.exec('DELETE FROM students');
  db.exec('DELETE FROM courses');
  
  teachers.forEach(teacher => {
    db.run(
      'INSERT INTO teachers (id, name, avatar, coverImage, subjects, degree, age, teachingYears, studentsCount, avgScoreImprovement, positiveRate, rating, description, tags, reviews, studentCases) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [
        teacher.id,
        teacher.name,
        teacher.avatar,
        teacher.coverImage,
        JSON.stringify(teacher.subjects),
        teacher.degree,
        teacher.age,
        teacher.teachingYears,
        teacher.studentsCount,
        teacher.avgScoreImprovement,
        teacher.positiveRate,
        teacher.rating,
        teacher.description,
        JSON.stringify(teacher.tags),
        JSON.stringify(teacher.reviews),
        JSON.stringify(teacher.studentCases),
      ]
    );
  });
  
  students.forEach(student => {
    db.run(
      'INSERT INTO students (id, name, grade, avatar, avatarColor, subjects, currentTeacher, totalClasses, completedClasses, avgScore, recentScore, attendanceRate, classRecords, examRecords) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [
        student.id,
        student.name,
        student.grade,
        student.avatar,
        student.avatarColor,
        JSON.stringify(student.subjects),
        student.currentTeacher,
        student.totalClasses,
        student.completedClasses,
        student.avgScore,
        student.recentScore,
        student.attendanceRate,
        JSON.stringify(student.classRecords),
        JSON.stringify(student.examRecords),
      ]
    );
  });
  
  saveDb();
  console.log('Initial data inserted successfully');
};

initData().catch(err => {
  console.error('Error initializing data:', err);
  process.exit(1);
});
