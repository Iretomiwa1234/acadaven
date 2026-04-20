import Layout from '../Layouts/Layout';
import { Link, usePage } from '@inertiajs/react';

export default function Home() {
    const { auth } = usePage().props;

    return (
        <Layout>
            <div className="text-center py-20">
                <h1 className="text-5xl font-bold text-gray-900 mb-4">Welcome to Acadaven</h1>
                <p className="text-lg text-gray-600 mb-8">Your academic platform.</p>
                {!auth.user && (
                    <div className="flex justify-center gap-4">
                        <Link href="/login" className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
                            Login
                        </Link>
                        <Link href="/register" className="bg-gray-200 text-gray-800 px-6 py-3 rounded-lg hover:bg-gray-300">
                            Register
                        </Link>
                    </div>
                )}
            </div>
        </Layout>
    );
}
