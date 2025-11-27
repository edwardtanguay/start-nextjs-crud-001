'use client';

import { Employee } from '@/types/employee';
import { Edit, Trash2, ArrowUpDown } from 'lucide-react';

interface EmployeeTableProps {
	employees: Employee[];
	onEdit: (employee: Employee) => void;
	onDelete: (id: string) => void;
	onSort: (field: keyof Employee) => void;
	sortField: keyof Employee | null;
	sortOrder: 'asc' | 'desc';
}

export default function EmployeeTable({
	employees,
	onEdit,
	onDelete,
	onSort,
	sortField,
	sortOrder,
}: EmployeeTableProps) {
	const headers: { key: keyof Employee; label: string }[] = [
		{ key: 'firstName', label: 'First Name' },
		{ key: 'lastName', label: 'Last Name' },
		{ key: 'email', label: 'Email' },
		{ key: 'position', label: 'Position' },
		{ key: 'department', label: 'Department' },
		{ key: 'salary', label: 'Salary' },
		{ key: 'startDate', label: 'Start Date' },
	];

	return (
		<div className="hidden sm:block overflow-x-auto rounded-lg border border-gray-200 shadow-sm">
			<table className="min-w-full divide-y divide-gray-200 bg-white text-sm">
				<thead className="bg-gray-50">
					<tr>
						{headers.map((header) => (
							<th
								key={header.key}
								onClick={() => onSort(header.key)}
								className="px-4 py-3 text-left font-medium text-gray-500 cursor-pointer hover:bg-gray-100 transition-colors"
							>
								<div className="flex items-center gap-1">
									{header.label}
									<ArrowUpDown className={`w-4 h-4 ${sortField === header.key ? 'text-gray-900' : 'text-gray-400'}`} />
								</div>
							</th>
						))}
						<th className="px-4 py-3 text-right font-medium text-gray-500">Actions</th>
					</tr>
				</thead>
				<tbody className="divide-y divide-gray-200">
					{employees.map((employee) => (
						<tr key={employee.id} className="hover:bg-gray-50">
							<td className="px-4 py-3 text-gray-900">{employee.firstName}</td>
							<td className="px-4 py-3 text-gray-900">{employee.lastName}</td>
							<td className="px-4 py-3 text-gray-600">{employee.email}</td>
							<td className="px-4 py-3 text-gray-600">{employee.position}</td>
							<td className="px-4 py-3 text-gray-600">{employee.department}</td>
							<td className="px-4 py-3 text-gray-600 font-mono">
								${employee.salary.toLocaleString()}
							</td>
							<td className="px-4 py-3 text-gray-600">{employee.startDate}</td>
							<td className="px-4 py-3 text-right flex justify-end gap-2">
								<button
									onClick={() => onEdit(employee)}
									className="p-1 text-blue-600 hover:bg-blue-50 rounded-md transition-colors"
									title="Edit"
								>
									<Edit className="w-4 h-4" />
								</button>
								<button
									onClick={() => onDelete(employee.id)}
									className="p-1 text-red-600 hover:bg-red-50 rounded-md transition-colors"
									title="Delete"
								>
									<Trash2 className="w-4 h-4" />
								</button>
							</td>
						</tr>
					))}
					{employees.length === 0 && (
						<tr>
							<td colSpan={8} className="px-4 py-8 text-center text-gray-500">
								No employees found.
							</td>
						</tr>
					)}
				</tbody>
			</table>
		</div>
	);
}
