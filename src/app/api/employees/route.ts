import { NextResponse } from 'next/server';
import { getEmployees, saveEmployees } from '@/lib/db';
import { Employee } from '@/types/employee';
import { v4 as uuidv4 } from 'uuid'; // We need uuid or similar. I'll use crypto.randomUUID() if available or just a simple random string since I didn't install uuid.

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get('q')?.toLowerCase() || '';
  const sort = searchParams.get('sort') || ''; // field:asc or field:desc

  let employees = await getEmployees();

  // Filtering
  if (query) {
    employees = employees.filter(emp => 
      emp.firstName.toLowerCase().includes(query) ||
      emp.lastName.toLowerCase().includes(query) ||
      emp.email.toLowerCase().includes(query) ||
      emp.department.toLowerCase().includes(query) ||
      emp.position.toLowerCase().includes(query)
    );
  }

  // Sorting
  if (sort) {
    const [field, order] = sort.split(':');
    employees.sort((a, b) => {
      const valA = a[field as keyof Employee];
      const valB = b[field as keyof Employee];

      if (valA < valB) return order === 'asc' ? -1 : 1;
      if (valA > valB) return order === 'asc' ? 1 : -1;
      return 0;
    });
  }

  return NextResponse.json(employees);
}

export async function POST(request: Request) {
  const body = await request.json();
  const employees = await getEmployees();
  
  const newEmployee: Employee = {
    ...body,
    id: crypto.randomUUID(),
  };

  employees.push(newEmployee);
  await saveEmployees(employees);

  return NextResponse.json(newEmployee, { status: 201 });
}
