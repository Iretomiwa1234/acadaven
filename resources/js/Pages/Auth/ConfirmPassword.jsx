import Layout from '../../Layouts/Layout';
import { useForm } from '@inertiajs/react';

export default function ConfirmPassword() {
    const { data, setData, post, processing, errors } = useForm({ password: '' });

    function submit(e) {
        e.preventDefault();
        post('/confirm-password');
    }

    return (
        <Layout>
            <div className="max-w-md mx-auto bg-white shadow rounded-lg p-6">
                <h1 className="text-2xl font-bold mb-4">Confirm Password</h1>
                <p className="text-sm text-gray-600 mb-6">
                    Please confirm your password before continuing.
                </p>
                <form onSubmit={submit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Password</label>
                        <input
                            type="password"
                            value={data.password}
                            onChange={(e) => setData('password', e.target.value)}
                            className="mt-1 block w-full rounded border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 px-3 py-2 border"
                        />
                        {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
                    </div>
                    <button
                        type="submit"
                        disabled={processing}
                        className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 disabled:opacity-50"
                    >
                        Confirm
                    </button>
                </form>
            </div>
        </Layout>
    );
}
