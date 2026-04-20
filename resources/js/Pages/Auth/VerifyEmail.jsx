import Layout from '../../Layouts/Layout';
import { useForm, usePage } from '@inertiajs/react';

export default function VerifyEmail() {
    const { flash } = usePage().props;
    const { post, processing } = useForm({});

    function submit(e) {
        e.preventDefault();
        post('/email/verification-notification');
    }

    return (
        <Layout>
            <div className="max-w-md mx-auto bg-white shadow rounded-lg p-6">
                <h1 className="text-2xl font-bold mb-4">Verify Email</h1>
                <p className="text-sm text-gray-600 mb-6">
                    Thanks for signing up! Please verify your email address by clicking the link we sent you.
                </p>
                {flash.status === 'verification-link-sent' && (
                    <div className="mb-4 text-sm text-green-600">
                        A new verification link has been sent to your email.
                    </div>
                )}
                <form onSubmit={submit}>
                    <button
                        type="submit"
                        disabled={processing}
                        className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 disabled:opacity-50"
                    >
                        Resend Verification Email
                    </button>
                </form>
            </div>
        </Layout>
    );
}
