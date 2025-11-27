import fs from 'fs/promises';
import path from 'path';
import { Employee } from '@/types/employee';

const dataFilePath = path.join(process.cwd(), 'data', 'employees.json');

export async function getEmployees(): Promise<Employee[]> {
  try {
    const data = await fs.readFile(dataFilePath, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    // If file doesn't exist, return empty array
    return [];
  }
}

export async function saveEmployees(employees: Employee[]): Promise<void> {
  await fs.writeFile(dataFilePath, JSON.stringify(employees, null, 2), 'utf-8');
}
