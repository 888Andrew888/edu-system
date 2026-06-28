"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.initializeLocalStorage = exports.getStudentById = exports.students = void 0;
const courses_1 = require("./courses");
const generateExamRecords = (subject, count) => {
    const records = [];
    const today = new Date();
    const total = subject === '数学' ? 150 : 100;
    for (let i = 0; i < count; i++) {
        const date = new Date(today);
        date.setDate(date.getDate() - i * 14);
        const month = date.getMonth() + 1;
        const day = date.getDate();
        const baseScore = Math.floor(Math.random() * 30) + 55;
        const score = Math.min(Math.floor(Math.random() * 15) + baseScore, total);
        let grade = 'C';
        const percentage = (score / total) * 100;
        if (percentage >= 90)
            grade = 'A*';
        else if (percentage >= 80)
            grade = 'A';
        else if (percentage >= 70)
            grade = 'B';
        records.push({
            id: `e${Date.now()}-${i}`,
            subject,
            date: `${month}月${day}日`,
            score,
            total,
            grade,
            analysis: [],
            teacherNote: '继续加油！',
            duration: '2小时',
        });
    }
    return records;
};
exports.students = [
    {
        id: '1',
        name: '林晓雨',
        initial: '林',
        initialColor: 'bg-blue-500',
        grade: '12年级',
        age: 17,
        school: '北京市第四中学',
        examBoard: 'Edexcel',
        subjects: ['数学', '物理', '经济'],
        progress: 69,
        description: '数学大题失分较多，主要集中在导数综合；物理电磁学仍需加强。',
        subjectProgress: [
            { subject: '数学', percentage: 72, target: 'A*' },
            { subject: '物理', percentage: 65, target: 'A' },
            { subject: '经济', percentage: 70, target: 'A' },
        ],
        examRecords: [
            ...generateExamRecords('数学', 6),
            ...generateExamRecords('物理', 5),
            ...generateExamRecords('经济', 4),
        ],
        classRecords: [
            {
                id: 'c1',
                subject: '数学',
                date: '6月26日',
                startTime: '14:00',
                endTime: '16:00',
                duration: 120,
                teacherName: '王建国',
                feedback: '今天重点讲解了导数与函数综合题的解题框架，晓雨对求导法则掌握扎实，但在分析函数单调性时仍有逻辑跳步的习惯。建议课后多做综合题，注意规范书写步骤。',
                photos: [],
                courseContents: ['导数基本运算', '极值与最值', '函数单调区间分析', '综合题解题框架'],
                summary: '林晓雨同学本节课专注投入，课堂互动积极。',
                status: 'completed',
                actualStartTime: '14:00',
                actualEndTime: '16:00',
                actualDuration: 120,
            },
            {
                id: 'c2',
                subject: '物理',
                date: '6月24日',
                startTime: '10:00',
                endTime: '12:00',
                duration: 120,
                teacherName: '李明辉',
                feedback: '电磁学专题复习，学生对基本概念掌握较好，但在综合应用方面还需要加强。',
                photos: [],
                courseContents: ['电场强度', '电势与电势能', '电磁感应', '综合应用'],
                summary: '林晓雨同学本节课表现良好，继续加油！',
                status: 'completed',
                actualStartTime: '10:00',
                actualEndTime: '12:00',
                actualDuration: 120,
            },
        ],
    },
    {
        id: '2',
        name: '张明远',
        initial: '张',
        initialColor: 'bg-green-500',
        grade: '11年级',
        age: 16,
        school: '上海中学',
        examBoard: 'CIE',
        subjects: ['经济', '商务', '会计'],
        progress: 79,
        description: '商科科目表现优异，数学基础需要巩固。',
        subjectProgress: [
            { subject: '经济', percentage: 88, target: 'A*' },
            { subject: '商务', percentage: 85, target: 'A*' },
            { subject: '会计', percentage: 75, target: 'A' },
        ],
        examRecords: [
            ...generateExamRecords('经济', 6),
            ...generateExamRecords('商务', 6),
            ...generateExamRecords('会计', 5),
        ],
        classRecords: [
            {
                id: 'c4',
                subject: '经济',
                date: '6月25日',
                startTime: '09:00',
                endTime: '11:00',
                duration: 120,
                teacherName: '陈雨薇',
                feedback: '宏观经济专题训练，学生表现出色，正确率达到90%以上。',
                photos: [],
                courseContents: ['宏观经济政策', '经济增长理论', '失业与通胀', '综合案例分析'],
                summary: '张明远同学本节课表现出色！',
                status: 'completed',
            },
        ],
    },
    {
        id: '3',
        name: '王思琪',
        initial: '王',
        initialColor: 'bg-purple-500',
        grade: '10年级',
        age: 15,
        school: '深圳市高级中学',
        examBoard: 'AP',
        subjects: ['中文', '生物', '化学'],
        progress: 75,
        description: '理科基础扎实，中文写作需要提升。',
        subjectProgress: [
            { subject: '中文', percentage: 70, target: 'A' },
            { subject: '生物', percentage: 82, target: 'A*' },
            { subject: '化学', percentage: 78, target: 'A' },
        ],
        examRecords: [
            ...generateExamRecords('中文', 6),
            ...generateExamRecords('生物', 6),
            ...generateExamRecords('化学', 5),
        ],
        classRecords: [
            {
                id: 'c6',
                subject: '中文',
                date: '6月27日',
                startTime: '10:00',
                endTime: '12:00',
                duration: 120,
                teacherName: '王建国',
                feedback: '作文专题辅导，重点讲解了审题和立意技巧。',
                photos: [],
                courseContents: ['作文审题', '立意技巧', '结构安排', '素材运用'],
                summary: '王思琪同学本节课有所收获！',
                status: 'completed',
            },
        ],
    },
    {
        id: '4',
        name: '陈宇航',
        initial: '陈',
        initialColor: 'bg-red-500',
        grade: '11年级',
        age: 16,
        school: '广州外国语学校',
        examBoard: 'IB',
        subjects: ['数学', '物理', '中文'],
        progress: 55,
        description: '基础较弱，需要重点突破数学和物理。',
        subjectProgress: [
            { subject: '数学', percentage: 55, target: 'B' },
            { subject: '物理', percentage: 50, target: 'B' },
            { subject: '中文', percentage: 65, target: 'A' },
        ],
        examRecords: [
            ...generateExamRecords('数学', 6),
            ...generateExamRecords('物理', 6),
            ...generateExamRecords('中文', 4),
        ],
        classRecords: [
            {
                id: 'c8',
                subject: '数学',
                date: '6月26日',
                startTime: '16:00',
                endTime: '18:00',
                duration: 120,
                teacherName: '林晓雯',
                feedback: '基础知识点复习，学生态度认真，进步明显。',
                photos: [],
                courseContents: ['二次函数', '几何基础', '代数运算', '基础练习'],
                summary: '陈宇航同学本节课进步明显！',
                status: 'completed',
            },
        ],
    },
    {
        id: '5',
        name: '刘雅婷',
        initial: '刘',
        initialColor: 'bg-orange-500',
        grade: '12年级',
        age: 17,
        school: '北京师范大学附属中学',
        examBoard: 'AQA',
        subjects: ['物理', '化学', '生物'],
        progress: 91,
        description: '理科成绩优秀，保持稳定发挥即可。',
        subjectProgress: [
            { subject: '物理', percentage: 95, target: 'A*' },
            { subject: '化学', percentage: 90, target: 'A*' },
            { subject: '生物', percentage: 88, target: 'A*' },
        ],
        examRecords: [
            ...generateExamRecords('物理', 6),
            ...generateExamRecords('化学', 6),
            ...generateExamRecords('生物', 5),
        ],
        classRecords: [
            {
                id: 'c9',
                subject: '物理',
                date: '6月25日',
                startTime: '09:00',
                endTime: '11:00',
                duration: 120,
                teacherName: '张明远',
                feedback: '综合复习，学生表现出色，几乎没有错题。',
                photos: [],
                courseContents: ['力学综合', '电磁学', '光学', '综合练习'],
                summary: '刘雅婷同学本节课表现出色！',
                status: 'completed',
            },
        ],
    },
    {
        id: '6',
        name: '赵子轩',
        initial: '赵',
        initialColor: 'bg-teal-500',
        grade: '10年级',
        age: 15,
        school: '南京外国语学校',
        examBoard: 'Edexcel',
        subjects: ['经济', '商务', '会计'],
        progress: 68,
        description: '商科科目进步明显，会计需要加强。',
        subjectProgress: [
            { subject: '经济', percentage: 72, target: 'A' },
            { subject: '商务', percentage: 70, target: 'A' },
            { subject: '会计', percentage: 62, target: 'B' },
        ],
        examRecords: [
            ...generateExamRecords('经济', 6),
            ...generateExamRecords('商务', 5),
            ...generateExamRecords('会计', 6),
        ],
        classRecords: [
            {
                id: 'c10',
                subject: '商务',
                date: '6月24日',
                startTime: '15:00',
                endTime: '17:00',
                duration: 120,
                teacherName: '陈雨薇',
                feedback: '商务案例分析训练，学生进步明显。',
                photos: [],
                courseContents: ['案例分析', '商业策略', '市场定位', '综合练习'],
                summary: '赵子轩同学本节课进步明显！',
                status: 'completed',
            },
        ],
    },
    {
        id: '7',
        name: '周雨涵',
        initial: '周',
        initialColor: 'bg-pink-500',
        grade: '11年级',
        age: 16,
        school: '杭州外国语学校',
        examBoard: 'Edexcel',
        subjects: ['数学', '物理', '化学'],
        progress: 82,
        description: '理科成绩优秀，数学竞赛获奖选手。',
        subjectProgress: [
            { subject: '数学', percentage: 88, target: 'A*' },
            { subject: '物理', percentage: 85, target: 'A*' },
            { subject: '化学', percentage: 78, target: 'A' },
        ],
        examRecords: [
            ...generateExamRecords('数学', 6),
            ...generateExamRecords('物理', 6),
            ...generateExamRecords('化学', 5),
        ],
        classRecords: [],
    },
    {
        id: '8',
        name: '吴嘉欣',
        initial: '吴',
        initialColor: 'bg-indigo-500',
        grade: '12年级',
        age: 17,
        school: '成都外国语学校',
        examBoard: 'CIE',
        subjects: ['中文', '经济', '商务'],
        progress: 75,
        description: '文科见长，对经济理论有浓厚兴趣。',
        subjectProgress: [
            { subject: '中文', percentage: 80, target: 'A*' },
            { subject: '经济', percentage: 72, target: 'A' },
            { subject: '商务', percentage: 75, target: 'A' },
        ],
        examRecords: [
            ...generateExamRecords('中文', 6),
            ...generateExamRecords('经济', 6),
            ...generateExamRecords('商务', 5),
        ],
        classRecords: [],
    },
    {
        id: '9',
        name: '郑浩宇',
        initial: '郑',
        initialColor: 'bg-yellow-500',
        grade: '10年级',
        age: 15,
        school: '武汉外国语学校',
        examBoard: 'AP',
        subjects: ['数学', '物理', '生物'],
        progress: 65,
        description: '理科基础一般，需要加强练习。',
        subjectProgress: [
            { subject: '数学', percentage: 60, target: 'B' },
            { subject: '物理', percentage: 62, target: 'B' },
            { subject: '生物', percentage: 72, target: 'A' },
        ],
        examRecords: [
            ...generateExamRecords('数学', 6),
            ...generateExamRecords('物理', 6),
            ...generateExamRecords('生物', 5),
        ],
        classRecords: [],
    },
    {
        id: '10',
        name: '孙思琪',
        initial: '孙',
        initialColor: 'bg-cyan-500',
        grade: '11年级',
        age: 16,
        school: '西安外国语学校',
        examBoard: 'IB',
        subjects: ['中文', '经济', '生物'],
        progress: 78,
        description: '综合素质优秀，各科均衡发展。',
        subjectProgress: [
            { subject: '中文', percentage: 75, target: 'A' },
            { subject: '经济', percentage: 80, target: 'A*' },
            { subject: '生物', percentage: 82, target: 'A*' },
        ],
        examRecords: [
            ...generateExamRecords('中文', 6),
            ...generateExamRecords('经济', 6),
            ...generateExamRecords('生物', 5),
        ],
        classRecords: [],
    },
    {
        id: '11',
        name: '黄天宇',
        initial: '黄',
        initialColor: 'bg-amber-500',
        grade: '12年级',
        age: 17,
        school: '重庆外国语学校',
        examBoard: 'AQA',
        subjects: ['数学', '会计', '物理'],
        progress: 85,
        description: '数理逻辑能力强，会计科目需要加强。',
        subjectProgress: [
            { subject: '数学', percentage: 90, target: 'A*' },
            { subject: '会计', percentage: 75, target: 'A' },
            { subject: '物理', percentage: 88, target: 'A*' },
        ],
        examRecords: [
            ...generateExamRecords('数学', 6),
            ...generateExamRecords('会计', 6),
            ...generateExamRecords('物理', 5),
        ],
        classRecords: [],
    },
];
const getStudentById = (id) => {
    return exports.students.find(student => student.id === id);
};
exports.getStudentById = getStudentById;
const initializeLocalStorage = () => {
    const saved = localStorage.getItem('students');
    if (!saved) {
        localStorage.setItem('students', JSON.stringify(exports.students));
    }
    else {
        try {
            const data = JSON.parse(saved);
            let needsUpdate = false;
            const updatedData = data.map((student) => {
                if (student.classRecords && student.classRecords.length > 0) {
                    const hasStatus = student.classRecords.every((c) => c.status);
                    if (!hasStatus) {
                        needsUpdate = true;
                        return {
                            ...student,
                            classRecords: student.classRecords.map((c) => ({
                                ...c,
                                status: c.status || 'completed',
                            })),
                        };
                    }
                }
                return student;
            });
            if (needsUpdate) {
                localStorage.setItem('students', JSON.stringify(updatedData));
            }
        }
        catch (e) {
            localStorage.setItem('students', JSON.stringify(exports.students));
        }
    }
    const coursesSaved = localStorage.getItem('courses');
    if (!coursesSaved) {
        localStorage.setItem('courses', JSON.stringify(courses_1.courses));
    }
};
exports.initializeLocalStorage = initializeLocalStorage;
