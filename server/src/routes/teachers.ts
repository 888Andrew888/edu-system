import express from 'express';
import { getDb, saveDb } from '../database';

const router = express.Router();

router.get('/', (req, res) => {
  try {
    const db = getDb();
    const rows = db.exec('SELECT * FROM teachers')[0]?.values || [];
    const columns = db.exec('SELECT * FROM teachers')[0]?.columns || [];
    const teachers = rows.map(row => {
      const obj: any = {};
      columns.forEach((col: string, i: number) => {
        obj[col] = row[i];
      });
      return {
        ...obj,
        subjects: obj.subjects ? JSON.parse(obj.subjects) : [],
        tags: obj.tags ? JSON.parse(obj.tags) : [],
        reviews: obj.reviews ? JSON.parse(obj.reviews) : [],
        studentCases: obj.studentCases ? JSON.parse(obj.studentCases) : [],
      };
    });
    res.json(teachers);
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
});

router.get('/:id', (req, res) => {
  try {
    const { id } = req.params;
    const db = getDb();
    const result = db.exec(`SELECT * FROM teachers WHERE id = '${id}'`)[0];
    if (!result) {
      res.status(404).json({ error: 'Teacher not found' });
      return;
    }
    const row = result.values[0];
    const columns = result.columns;
    const obj: any = {};
    columns.forEach((col: string, i: number) => {
      obj[col] = row[i];
    });
    const teacher = {
      ...obj,
      subjects: obj.subjects ? JSON.parse(obj.subjects) : [],
      tags: obj.tags ? JSON.parse(obj.tags) : [],
      reviews: obj.reviews ? JSON.parse(obj.reviews) : [],
      studentCases: obj.studentCases ? JSON.parse(obj.studentCases) : [],
    };
    res.json(teacher);
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
});

router.post('/', (req, res) => {
  try {
    const teacher = req.body;
    const db = getDb();
    db.run(
      `INSERT INTO teachers (id, name, avatar, coverImage, degree, subjects, studentsCount, rating, experience, description, education, age, teachingYears, tags, avgScoreImprovement, positiveRate, reviews, studentCases) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        teacher.id,
        teacher.name,
        teacher.avatar,
        teacher.coverImage,
        teacher.degree,
        JSON.stringify(teacher.subjects),
        teacher.studentsCount,
        teacher.rating,
        teacher.experience,
        teacher.description,
        teacher.education,
        teacher.age,
        teacher.teachingYears,
        JSON.stringify(teacher.tags),
        teacher.avgScoreImprovement,
        teacher.positiveRate,
        JSON.stringify(teacher.reviews),
        JSON.stringify(teacher.studentCases)
      ]
    );
    saveDb();
    res.status(201).json({ id: teacher.id, ...teacher });
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
});

router.put('/:id', (req, res) => {
  try {
    const { id } = req.params;
    const teacher = req.body;
    const db = getDb();
    db.run(
      `UPDATE teachers SET name = ?, avatar = ?, coverImage = ?, degree = ?, subjects = ?, studentsCount = ?, rating = ?, experience = ?, description = ?, education = ?, age = ?, teachingYears = ?, tags = ?, avgScoreImprovement = ?, positiveRate = ?, reviews = ?, studentCases = ? WHERE id = ?`,
      [
        teacher.name,
        teacher.avatar,
        teacher.coverImage,
        teacher.degree,
        JSON.stringify(teacher.subjects),
        teacher.studentsCount,
        teacher.rating,
        teacher.experience,
        teacher.description,
        teacher.education,
        teacher.age,
        teacher.teachingYears,
        JSON.stringify(teacher.tags),
        teacher.avgScoreImprovement,
        teacher.positiveRate,
        JSON.stringify(teacher.reviews),
        JSON.stringify(teacher.studentCases),
        id
      ]
    );
    saveDb();
    res.json({ id, ...teacher });
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
});

router.delete('/:id', (req, res) => {
  try {
    const { id } = req.params;
    const db = getDb();
    db.run(`DELETE FROM teachers WHERE id = ?`, [id]);
    saveDb();
    res.json({ message: 'Teacher deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
});

export default router;