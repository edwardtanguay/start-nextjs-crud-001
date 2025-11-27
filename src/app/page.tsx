'use client';

import { useState, useEffect, useCallback } from 'react';
import { Employee } from '@/types/employee';
import EmployeeTable from '@/components/EmployeeTable';
import EmployeeCardList from '@/components/EmployeeCardList';
import EmployeeFormModal from '@/components/EmployeeFormModal';
import { Plus, Search, Users } from 'lucide-react';

export default function Home() {
	const [employees, setEmployees] = useState<Employee[]>([]);
	const [isLoading, setIsLoading] = useState(true);
	const [searchTerm, setSearchTerm] = useState('');
	const [sortField, setSortField] = useState<keyof Employee | null>(null);
	const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

	const [isModalOpen, setIsModalOpen] = useState(false);
	const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);

	const fetchEmployees = useCallback(async () => {
		setIsLoading(true);
		try {
			const params = new URLSearchParams();
			if (searchTerm) params.append('q', searchTerm);
			if (sortField) params.append('sort', `${sortField}:${sortOrder}`);

			const res = await fetch(`/api/employees?${params.toString()}`);
			if (!res.ok) throw new Error('Failed to fetch');
			const data = await res.json();
			setEmployees(data);
		} catch (error) {
			console.error(error);
		} finally {
			setIsLoading(false);
		}
	}, [searchTerm, sortField, sortOrder]);

	// Debounce search
	useEffect(() => {
		const timer = setTimeout(() => {
			fetchEmployees();
		}, 300);
		return () => clearTimeout(timer);
	}, [fetchEmployees]);

	const handleCreate = async (data: Omit<Employee, 'id'>) => {
		try {
			const res = await fetch('/api/employees', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify(data),
			});
			if (!res.ok) throw new Error('Failed to create');
			fetchEmployees();
		} catch (error) {
			console.error(error);
		}
	};

	const handleUpdate = async (data: Employee) => {
		try {
			const res = await fetch(`/api/employees/${data.id}`, {
				method: 'PUT',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify(data),
			});
			if (!res.ok) throw new Error('Failed to update');
			fetchEmployees();
		} catch (error) {
			console.error(error);
		}
	};

	const handleDelete = async (id: string) => {
		if (!confirm('Are you sure you want to delete this employee?')) return;
		try {
			const res = await fetch(`/api/employees/${id}`, {
				method: 'DELETE',
			});
			if (!res.ok) throw new Error('Failed to delete');
			fetchEmployees();
		} catch (error) {
			console.error(error);
		}
	};

	const handleSort = (field: keyof Employee) => {
		if (sortField === field) {
			setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
		} else {
			setSortField(field);
			setSortOrder('asc');
		}
	};

	const openCreateModal = () => {
		setEditingEmployee(null);
		setIsModalOpen(true);
	};

	const openEditModal = (employee: Employee) => {
		setEditingEmployee(employee);
		setIsModalOpen(true);
	};

	return (
		<main className="min-h-screen bg-gray-50 p-4 sm:p-8">
			<div className="max-w-7xl mx-auto space-y-6">
				{/* Header */}
				<div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
					<div className="flex items-center gap-3">
						<div className="p-2 bg-blue-600 rounded-lg shadow-sm">
							<Users className="w-6 h-6 text-white" />
						</div>
						<div>
							<h1 className="text-2xl font-bold text-gray-900">Employees</h1>
							<p className="text-sm text-gray-500">Manage your team members</p>
						</div>
					</div>
					<button
						onClick={openCreateModal}
						className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg shadow-sm transition-colors"
					>
						<Plus className="w-4 h-4" />
						Add Employee
					</button>
				</div>

				{/* Controls */}
				<div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
					<div className="relative">
						<Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
						<input
							type="text"
							placeholder="Search employees..."
							className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
							value={searchTerm}
							onChange={(e) => setSearchTerm(e.target.value)}
						/>
					</div>
				</div>

				{/* Content */}
				{isLoading ? (
					<div className="flex justify-center py-12">
						<div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
					</div>
				) : (
					<>
						<EmployeeTable
							employees={employees}
							onEdit={openEditModal}
							onDelete={handleDelete}
							onSort={handleSort}
							sortField={sortField}
							sortOrder={sortOrder}
						/>
						<EmployeeCardList
							employees={employees}
							onEdit={openEditModal}
							onDelete={handleDelete}
						/>
					</>
				)}
			</div>

			<EmployeeFormModal
				isOpen={isModalOpen}
				onClose={() => setIsModalOpen(false)}
				onSubmit={editingEmployee ? handleUpdate : handleCreate}
				initialData={editingEmployee}
			/>
		</main>
	);
}
