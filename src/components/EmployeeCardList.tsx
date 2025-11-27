'use client';

import { Employee } from '@/types/employee';
import { Edit, Trash2, Mail, Briefcase, Building, DollarSign, Calendar } from 'lucide-react';

interface EmployeeCardListProps {
	employees: Employee[];
	onEdit: (employee: Employee) => void;
	onDelete: (id: string) => void;
}

export default function EmployeeCardList({ employees, onEdit, onDelete }: EmployeeCardListProps) {
	return (
		<div className="sm:hidden space-y-4">
			{employees.map((employee) => (
				<div key={employee.id} className="bg-white rounded-lg border border-gray-200 shadow-sm p-4 space-y-3">
					<div className="flex justify-between items-start">
						<div>
							<h3 className="text-lg font-semibold text-gray-900">
								{employee.firstName} {employee.lastName}
							</h3>
							<p className="text-sm text-gray-500">{employee.position}</p>
						</div>
						<div className="flex gap-2">
							<button
								onClick={() => onEdit(employee)}
								className="p-2 text-blue-600 hover:bg-blue-50 rounded-full transition-colors"
							>
								<Edit className="w-4 h-4" />
							</button>
							<button
								onClick={() => onDelete(employee.id)}
								className="p-2 text-red-600 hover:bg-red-50 rounded-full transition-colors"
							>
								<Trash2 className="w-4 h-4" />
							</button>
						</div>
					</div>

					<div className="space-y-2 text-sm text-gray-600">
						<div className="flex items-center gap-2">
							<Mail className="w-4 h-4 text-gray-400" />
							<span className="truncate">{employee.email}</span>
						</div>
						<div className="flex items-center gap-2">
							<Building className="w-4 h-4 text-gray-400" />
							<span>{employee.department}</span>
						</div>
						<div className="flex items-center gap-2">
							<DollarSign className="w-4 h-4 text-gray-400" />
							<span>${employee.salary.toLocaleString()}</span>
						</div>
						<div className="flex items-center gap-2">
							<Calendar className="w-4 h-4 text-gray-400" />
							<span>{employee.startDate}</span>
						</div>
					</div>
				</div>
			))}
			{employees.length === 0 && (
				<div className="text-center py-8 text-gray-500">
					No employees found.
				</div>
			)}
		</div>
	);
}
