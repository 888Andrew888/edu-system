import express from 'express';
import { getDb, saveDb } from '../database';

const router = express.Router();

router.get('/', (req, res) => {
  try {
    const db = getDb();
    const rows = db.exec('SELECT * FROM courses')[0]?.values || [];
    const columns = db.exec('SELECT * FROM courses')[0]?.columns || [];
    const courses = rows.map(row => {
      const obj: any = {};
      columns.forEach((col: string, i: number) => {
        obj[col] = row[i];
      });
      return obj;
    });
    res.json(courses);
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
});

router.get('/:id', (req, res) => {
  try {
    const { id } = req.params;
    const db = getDb();
    const result = db.exec(`SELECT * FROM courses WHERE id = '${id}'`)[0];
    if (!result) {
      res.status(404).json({ error: 'Course not found' });
      return;
    }
    const row = result.values[0];
    const columns = result.columns;
    const obj: any = {};
    columns.forEach((col: string, i: number) => {
      obj[col] = row[i];
    });
    res.json(obj);
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
});

router.post('/', (req, res) => {
  try {
    const course = req.body;
    const db = getDb();
    db.run(
      `INSERT INTO courses (id, title, subject, date, startTime, endTime, duration, teacherName, studentName, studentId, location, status, classRecordId) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        course.id,
        course.title,
        course.subject,
        course.date,
        course.startTime,
        course.endTime,
        course.duration,
        course.teacherName,
        course.studentName,
        course.studentId,
        course.location,
        course.status || 'pending',
        course.classRecordId || null
      ]
    );
    saveDb();
    res.status(201).json({ id: course.id, ...course });
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
});

router.put('/:id', (req, res) => {
  try {
    const { id } = req.params;
    const course = req.body;
    const db = getDb();
    db.run(
      `UPDATE courses SET title = ?, subject = ?, date = ?, startTime = ?, endTime = ?, duration = ?, teacherName = ?, studentName = ?, studentId = ?, location = ?, status = ?, classRecordId = ? WHERE id = ?`,
      [
        course.title,
        course.subject,
        course.date,
        course.startTime,
        course.endTime,
        course.duration,
        course.teacherName,
        course.studentName,
        course.studentId,
        course.location,
        course.status,
        course.classRecordId,
        id
      ]
    );
    saveDb();
    res.json({ id, ...course });
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
});

router.delete('/:id', (req, res) => {
  try {
    const { id } = req.params;
    const db = getDb();
    db.run(`DELETE FROM courses WHERE id = ?`, [id]);
    saveDb();
    res.json({ message: 'Course deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
});

router.get('/student/:studentId', (req, res) => {
  try {
    const { studentId } = req.params;
    const db = getDb();
    const rows = db.exec(`SELECT * FROM courses WHERE studentId = '${studentId}'`)[0]?.values || [];
    const columns = db.exec(`SELECT * FROM courses WHERE studentId = '${studentId}'`)[0]?.columns || [];
    const courses = rows.map(row => {
      const obj: any = {};
      columns.forEach((col: string, i: number) => {
        obj[col] = row[i];
      });
      return obj;
    });
    res.json(courses);
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
});

export default router;