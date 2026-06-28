import initSqlJs from 'sql.js';
import fs from 'fs';
import path from 'path';

const dbPath = path.join(__dirname, '../database.sqlite');

let db: any = null;

export const initDb = async () => {
  const SQL = await initSqlJs({
    locateFile: file => `node_modules/sql.js/dist/${file}`
  });

  if (fs.existsSync(dbPath)) {
    const data = fs.readFileSync(dbPath);
    db = new SQL.Database(data);
  } else {
    db = new SQL.Database();
    initTables();
  }

  console.log('Connected to SQLite database');
};

const initTables = () => {
  db.run(`
    CREATE TABLE IF NOT EXISTS teachers (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      avatar TEXT,
      coverImage TEXT,
      degree TEXT,
      subjects TEXT,
      studentsCount INTEGER,
      rating REAL,
      experience TEXT,
      description TEXT,
      education TEXT,
      age INTEGER,
      teachingYears INTEGER,
      tags TEXT,
      avgScoreImprovement INTEGER,
      positiveRate INTEGER,
      reviews TEXT,
      studentCases TEXT
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS students (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      grade TEXT,
      avatar TEXT,
      avatarColor TEXT,
      subjects TEXT,
      currentTeacher TEXT,
      totalClasses INTEGER,
      completedClasses INTEGER,
      avgScore INTEGER,
      recentScore INTEGER,
      attendanceRate INTEGER,
      classRecords TEXT,
      examRecords TEXT
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS courses (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      subject TEXT,
      date TEXT,
      startTime TEXT,
      endTime TEXT,
      duration INTEGER,
      teacherName TEXT,
      studentName TEXT,
      studentId TEXT,
      location TEXT,
      status TEXT DEFAULT 'pending',
      classRecordId TEXT
    )
  `);

  saveDb();
};

export const saveDb = () => {
  if (db) {
    const data = db.export();
    fs.writeFileSync(dbPath, Buffer.from(data));
  }
};

export const getDb = () => db;

export default db;