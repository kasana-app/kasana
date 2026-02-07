import SessionController from '@/actions/App/Http/Controllers/SessionController';
import { Heading } from '@/components/atoms/Heading';
import { Input } from '@/components/atoms/Input';
import { Text } from '@/components/atoms/Text';
import SocialAuthButton from '@/components/social-auth-button';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { register } from '@/routes';
import { request } from '@/routes/password';
import { Form, Head } from '@inertiajs/react';
import { ChevronLeft, LoaderCircle, Lock, Mail } from 'lucide-react';

interface LoginProps {
    status?: string;
    canResetPassword: boolean;
}

export default function Login({ status, canResetPassword }: LoginProps) {
    const handleBack = () => {
        window.history.back();
    };

    return (
        <>
            <Head title="Log in" />
            <div className="flex max-h-screen min-h-screen flex-col items-center justify-center bg-stone-950 p-6 md:min-h-lvh md:p-10">
                <div className="flex max-h-screen min-h-screen w-full max-w-xl flex-col py-6 md:min-h-200 md:py-0">
                    {/* Header with back button */}
                    <div className="mb-8 flex items-center gap-4">
                        <button
                            onClick={handleBack}
                            className="-ml-2 p-2"
                            type="button"
                        >
                            <ChevronLeft size={24} className="text-stone-400" />
                        </button>
                        <div>
                            <Heading level={4} className="text-stone-100">
                                Log in to your account
                            </Heading>
                            <Text size="sm" className="text-stone-400">
                                Enter your email and password below
                            </Text>
                        </div>
                    </div>

                    {status && (
                        <div className="mb-4 text-center text-sm font-medium text-green-600">
                            {status}
                        </div>
                    )}

                    {/* Form - with flex-1 to push button to bottom */}
                    <Form
                        {...SessionController.store.form()}
                        resetOnSuccess={['password']}
                        disableWhileProcessing
                        className="flex flex-1 flex-col"
                    >
                        {({ processing, errors }) => (
                            <>
                                {/* Social Auth Section */}
                                <div className="mb-6 flex flex-col gap-3">
                                    <SocialAuthButton
                                        provider="google"
                                        label="Continue with Google"
                                    />
                                    <SocialAuthButton
                                        provider="apple"
                                        label="Continue with Apple"
                                        disabled={true}
                                    />
                                </div>

                                {/* Divider */}
                                <div className="mb-6 flex items-center gap-4">
                                    <div className="h-px flex-1 bg-stone-700" />
                                    <span className="text-sm text-stone-500">
                                        or
                                    </span>
                                    <div className="h-px flex-1 bg-stone-700" />
                                </div>

                                {/* Email/Password Form */}
                                <div className="flex flex-col gap-4">
                                    <Input
                                        icon={Mail}
                                        type="email"
                                        name="email"
                                        placeholder="Email address"
                                        required
                                        autoFocus
                                        tabIndex={1}
                                        autoComplete="email"
                                        error={errors.email}
                                    />

                                    <Input
                                        icon={Lock}
                                        type="password"
                                        name="password"
                                        placeholder="Password"
                                        required
                                        tabIndex={2}
                                        autoComplete="current-password"
                                        error={errors.password}
                                    />

                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center space-x-3">
                                            <Checkbox
                                                id="remember"
                                                name="remember"
                                                tabIndex={3}
                                            />
                                            <Label
                                                htmlFor="remember"
                                                className="text-stone-400"
                                            >
                                                Remember me
                                            </Label>
                                        </div>
                                        {canResetPassword && (
                                            <TextLink
                                                href={request()}
                                                className="text-sm"
                                                tabIndex={4}
                                            >
                                                Forgot password?
                                            </TextLink>
                                        )}
                                    </div>
                                </div>

                                <div className="mt-auto space-y-4 md:mt-8">
                                    <Button
                                        type="submit"
                                        className="w-full"
                                        tabIndex={5}
                                        disabled={processing}
                                        data-test="login-button"
                                        size="lg"
                                    >
                                        {processing && (
                                            <LoaderCircle className="h-4 w-4 animate-spin" />
                                        )}
                                        Log in
                                    </Button>

                                    <div className="text-center">
                                        <Text
                                            size="sm"
                                            className="text-stone-400"
                                        >
                                            Don't have an account?{' '}
                                            <TextLink
                                                href={register()}
                                                tabIndex={6}
                                            >
                                                Sign up
                                            </TextLink>
                                        </Text>
                                    </div>
                                </div>
                            </>
                        )}
                    </Form>
                </div>
            </div>
        </>
    );
}
