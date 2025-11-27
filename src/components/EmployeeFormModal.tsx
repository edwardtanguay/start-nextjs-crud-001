'use client';

import { useState, useEffect } from 'react';
import { Employee } from '@/types/employee';
import { X } from 'lucide-react';

interface EmployeeFormModalProps {
	isOpen: boolean;
	onClose: () => void;
	onSubmit: (employee: Omit<Employee, 'id'> | Employee) => void;
	initialData?: Employee | null;
}

export default function EmployeeFormModal({ isOpen, onClose, onSubmit, initialData }: EmployeeFormModalProps) {
	const [formData, setFormData] = useState({
		firstName: '',
		lastName: '',
		email: '',
		position: '',
		department: '',
		salary: 0,
		startDate: '',
	});

	useEffect(() => {
		if (initialData) {
			setFormData({
				firstName: initialData.firstName,
				lastName: initialData.lastName,
				email: initialData.email,
				position: initialData.position,
				department: initialData.department,
				salary: initialData.salary,
				startDate: initialData.startDate,
			});
		} else {
			setFormData({
				firstName: '',
				lastName: '',
				email: '',
				position: '',
				department: '',
				salary: 0,
				startDate: new Date().toISOString().split('T')[0],
			});
		}
	}, [initialData, isOpen]);

	if (!isOpen) return null;

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		if (initialData) {
			onSubmit({ ...formData, id: initialData.id });
		} else {
			onSubmit(formData);
		}
		onClose();
	};

	return (
		<div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
			<div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in duration-200">
				<div className="flex justify-between items-center p-4 border-b border-gray-100">
					<h2 className="text-lg font-semibold text-gray-900">
						{initialData ? 'Edit Employee' : 'Add New Employee'}
					</h2>
					<button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
						<X className="w-5 h-5" />
					</button>
				</div>

				<form onSubmit={handleSubmit} className="p-4 space-y-4">
					<div className="grid grid-cols-2 gap-4">
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
							<input
								type="text"
								required
								className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
								value={formData.firstName}
								onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
							/>
						</div>
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
							<input
								type="text"
								required
								className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
								value={formData.lastName}
								onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
							/>
						</div>
					</div>

					<div>
						<label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
						<input
							type="email"
							required
							className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
							value={formData.email}
							onChange={(e) => setFormData({ ...formData, email: e.target.value })}
						/>
					</div>

					<div className="grid grid-cols-2 gap-4">
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-1">Position</label>
							<input
								type="text"
								required
								className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
								value={formData.position}
								onChange={(e) => setFormData({ ...formData, position: e.target.value })}
							/>
						</div>
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-1">Department</label>
							<input
								type="text"
								required
								className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
								value={formData.department}
								onChange={(e) => setFormData({ ...formData, department: e.target.value })}
							/>
						</div>
					</div>

					<div className="grid grid-cols-2 gap-4">
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-1">Salary</label>
							<input
								type="number"
								required
								min="0"
								className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
								value={formData.salary}
								onChange={(e) => setFormData({ ...formData, salary: Number(e.target.value) })}
							/>
						</div>
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-1">Start Date</label>
							<input
								type="date"
								required
								className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
								value={formData.startDate}
								onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
							/>
						</div>
					</div>

					<div className="flex justify-end gap-3 mt-6 pt-4 border-t border-gray-100">
						<button
							type="button"
							onClick={onClose}
							className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
						>
							Cancel
						</button>
						<button
							type="submit"
							className="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-sm transition-colors"
						>
							{initialData ? 'Save Changes' : 'Create Employee'}
						</button>
					</div>
				</form>
			</div>
		</div>
	);
}
