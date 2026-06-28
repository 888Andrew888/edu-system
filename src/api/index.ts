const BASE_URL = 'http://localhost:3000/api';

export const api = {
  students: {
    getAll: async () => {
      const res = await fetch(`${BASE_URL}/students`);
      return res.json();
    },
    getById: async (id: string) => {
      const res = await fetch(`${BASE_URL}/students/${id}`);
      return res.json();
    },
    create: async (student: any) => {
      const res = await fetch(`${BASE_URL}/students`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(student),
      });
      return res.json();
    },
    update: async (id: string, student: any) => {
      const res = await fetch(`${BASE_URL}/students/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(student),
      });
      return res.json();
    },
    delete: async (id: string) => {
      const res = await fetch(`${BASE_URL}/students/${id}`, {
        method: 'DELETE',
      });
      return res.json();
    },
  },
  teachers: {
    getAll: async () => {
      const res = await fetch(`${BASE_URL}/teachers`);
      return res.json();
    },
    getById: async (id: string) => {
      const res = await fetch(`${BASE_URL}/teachers/${id}`);
      return res.json();
    },
    create: async (teacher: any) => {
      const res = await fetch(`${BASE_URL}/teachers`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(teacher),
      });
      return res.json();
    },
    update: async (id: string, teacher: any) => {
      const res = await fetch(`${BASE_URL}/teachers/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(teacher),
      });
      return res.json();
    },
    delete: async (id: string) => {
      const res = await fetch(`${BASE_URL}/teachers/${id}`, {
        method: 'DELETE',
      });
      return res.json();
    },
  },
  courses: {
    getAll: async () => {
      const res = await fetch(`${BASE_URL}/courses`);
      return res.json();
    },
    getById: async (id: string) => {
      const res = await fetch(`${BASE_URL}/courses/${id}`);
      return res.json();
    },
    getByStudentId: async (studentId: string) => {
      const res = await fetch(`${BASE_URL}/courses/student/${studentId}`);
      return res.json();
    },
    create: async (course: any) => {
      const res = await fetch(`${BASE_URL}/courses`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(course),
      });
      return res.json();
    },
    update: async (id: string, course: any) => {
      const res = await fetch(`${BASE_URL}/courses/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(course),
      });
      return res.json();
    },
    delete: async (id: string) => {
      const res = await fetch(`${BASE_URL}/courses/${id}`, {
        method: 'DELETE',
      });
      return res.json();
    },
  },
};