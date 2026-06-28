import express from 'express';
import { getDb, saveDb } from '../database';

const router = express.Router();

router.get('/', (req, res) => {
  try {
    const db = getDb();
    const rows = db.exec('SELECT * FROM students')[0]?.values || [];
    const columns = db.exec('SELECT * FROM students')[0]?.columns || [];
    const students = rows.map(row => {
      const obj: any = {};
      columns.forEach((col: string, i: number) => {
        obj[col] = row[i];
      });
      return {
        ...obj,
        subjects: obj.subjects ? JSON.parse(obj.subjects) : [],
        subjectProgress: obj.subjectProgress ? JSON.parse(obj.subjectProgress) : [],
        examRecords: obj.examRecords ? JSON.parse(obj.examRecords) : [],
        classRecords: obj.classRecords ? JSON.parse(obj.classRecords) : [],
      };
    });
    res.json(students);
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
});

router.get('/:id', (req, res) => {
  try {
    const { id } = req.params;
    const db = getDb();
    const result = db.exec(`SELECT * FROM students WHERE id = '${id}'`)[0];
    if (!result) {
      res.status(404).json({ error: 'Student not found' });
      return;
    }
    const row = result.values[0];
    const columns = result.columns;
    const obj: any = {};
    columns.forEach((col: string, i: number) => {
      obj[col] = row[i];
    });
    const student = {
      ...obj,
      subjects: obj.subjects ? JSON.parse(obj.subjects) : [],
      subjectProgress: obj.subjectProgress ? JSON.parse(obj.subjectProgress) : [],
      examRecords: obj.examRecords ? JSON.parse(obj.examRecords) : [],
      classRecords: obj.classRecords ? JSON.parse(obj.classRecords) : [],
    };
    res.json(student);
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
});

router.post('/', (req, res) => {
  try {
    const student = req.body;
    const db = getDb();
    db.run(
      `INSERT INTO students (id, name, initial, initialColor, grade, age, school, examBoard, subjects, progress, description, subjectProgress, examRecords, classRecords) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        student.id,
        student.name,
        student.initial,
        student.initialColor,
        student.grade,
        student.age,
        student.school,
        student.examBoard,
        JSON.stringify(student.subjects),
        student.progress,
        student.description,
        JSON.stringify(student.subjectProgress),
        JSON.stringify(student.examRecords),
        JSON.stringify(student.classRecords)
      ]
    );
    saveDb();
    res.status(201).json({ id: student.id, ...student });
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
});

router.put('/:id', (req, res) => {
  try {
    const { id } = req.params;
    const student = req.body;
    const db = getDb();
    db.run(
      `UPDATE students SET name = ?, initial = ?, initialColor = ?, grade = ?, age = ?, school = ?, examBoard = ?, subjects = ?, progress = ?, description = ?, subjectProgress = ?, examRecords = ?, classRecords = ? WHERE id = ?`,
      [
        student.name,
        student.initial,
        student.initialColor,
        student.grade,
        student.age,
        student.school,
        student.examBoard,
        JSON.stringify(student.subjects),
        student.progress,
        student.description,
        JSON.stringify(student.subjectProgress),
        JSON.stringify(student.examRecords),
        JSON.stringify(student.classRecords),
        id
      ]
    );
    saveDb();
    res.json({ id, ...student });
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
});

router.delete('/:id', (req, res) => {
  try {
    const { id } = req.params;
    const db = getDb();
    db.run(`DELETE FROM students WHERE id = ?`, [id]);
    saveDb();
    res.json({ message: 'Student deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
});

export default router;