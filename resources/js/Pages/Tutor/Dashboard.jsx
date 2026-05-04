import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';

export default function Dashboard() {
    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    Tutor Dashboard
                </h2>
            }
        >
            <Head title="Tutor Dashboard" />

            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
                        <div className="p-6 text-gray-900">
                            Welcome back, Professor! Manage your sessions and students here.
                        </div>
                    </div>

                    <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-4">
                        {/* Stats Cards */}
                        <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
                            <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider">Total Earnings</h3>
                            <p className="mt-2 text-2xl font-bold text-primary">₦0.00</p>
                        </div>
                        <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
                            <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider">Active Students</h3>
                            <p className="mt-2 text-2xl font-bold text-primary">0</p>
                        </div>
                        <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
                            <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider">Sessions This Week</h3>
                            <p className="mt-2 text-2xl font-bold text-primary">0</p>
                        </div>
                        <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
                            <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider">Rating</h3>
                            <p className="mt-2 text-2xl font-bold text-primary">N/A</p>
                        </div>
                    </div>

                    <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
                        <div className="rounded-xl bg-white p-6 shadow-sm border border-gray-100">
                            <h3 className="text-lg font-semibold text-gray-800 mb-4">Upcoming Sessions</h3>
                            <div className="flex flex-col gap-3">
                                <p className="text-sm text-gray-500 italic">No upcoming sessions scheduled.</p>
                            </div>
                        </div>
                        <div className="rounded-xl bg-white p-6 shadow-sm border border-gray-100">
                            <h3 className="text-lg font-semibold text-gray-800 mb-4">Recent Inquiries</h3>
                            <div className="flex flex-col gap-3">
                                <p className="text-sm text-gray-500 italic">No new student inquiries.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
