import { NextResponse } from 'next/server';
import { getEmployees, saveEmployees } from '@/lib/db';

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body = await request.json();
  const employees = await getEmployees();
  
  const index = employees.findIndex(emp => emp.id === id);
  if (index === -1) {
    return NextResponse.json({ error: 'Employee not found' }, { status: 404 });
  }

  employees[index] = { ...employees[index], ...body, id }; // Ensure ID doesn't change
  await saveEmployees(employees);

  return NextResponse.json(employees[index]);
}

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const employees = await getEmployees();
  
  const filteredEmployees = employees.filter(emp => emp.id !== id);
  
  if (filteredEmployees.length === employees.length) {
    return NextResponse.json({ error: 'Employee not found' }, { status: 404 });
  }

  await saveEmployees(filteredEmployees);

  return NextResponse.json({ message: 'Employee deleted' });
}
