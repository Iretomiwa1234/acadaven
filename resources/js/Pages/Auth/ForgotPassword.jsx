import Layout from '../../Layouts/Layout';
import { useForm } from '@inertiajs/react';
import { usePage } from '@inertiajs/react';

export default function ForgotPassword() {
    const { flash } = usePage().props;
    const { data, setData, post, processing, errors } = useForm({ email: '' });

    function submit(e) {
        e.preventDefault();
        post('/forgot-password');
    }

    return (
        <Layout>
            <div className="max-w-md mx-auto bg-white shadow rounded-lg p-6">
                <h1 className="text-2xl font-bold mb-4">Forgot Password</h1>
                <p className="text-sm text-gray-600 mb-6">
                    Enter your email and we'll send you a password reset link.
                </p>
                {flash.status && <div className="mb-4 text-sm text-green-600">{flash.status}</div>}
                <form onSubmit={submit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Email</label>
                        <input
                            type="email"
                            value={data.email}
                            onChange={(e) => setData('email', e.target.value)}
                            className="mt-1 block w-full rounded border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 px-3 py-2 border"
                        />
                        {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                    </div>
                    <button
                        type="submit"
                        disabled={processing}
                        className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 disabled:opacity-50"
                    >
                        Send Reset Link
                    </button>
                </form>
            </div>
        </Layout>
    );
}
