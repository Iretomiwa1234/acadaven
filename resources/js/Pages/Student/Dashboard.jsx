import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';

export default function Dashboard() {
    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    Student Dashboard
                </h2>
            }
        >
            <Head title="Student Dashboard" />

            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
                        <div className="p-6 text-gray-900">
                            Welcome back! You're logged in as a student.
                        </div>
                    </div>

                    <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
                        {/* Stats Cards */}
                        <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
                            <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider">Upcoming Sessions</h3>
                            <p className="mt-2 text-3xl font-bold text-primary">0</p>
                        </div>
                        <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
                            <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider">Completed Hours</h3>
                            <p className="mt-2 text-3xl font-bold text-primary">0</p>
                        </div>
                        <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
                            <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider">Active Tutors</h3>
                            <p className="mt-2 text-3xl font-bold text-primary">0</p>
                        </div>
                    </div>

                    <div className="mt-8">
                        <h3 className="text-lg font-semibold text-gray-800 mb-4">Recommended Tutors</h3>
                        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                            {/* Placeholder for tutor cards */}
                            <div className="animate-pulse rounded-xl bg-gray-50 p-4 h-48 border border-dashed border-gray-200 flex items-center justify-center">
                                <span className="text-gray-400 text-sm">No tutors found matching your profile</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
