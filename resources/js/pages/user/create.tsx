import UserController from '@/actions/App/Http/Controllers/UserController';
import { Heading } from '@/components/atoms/Heading';
import { Input } from '@/components/atoms/Input';
import { Text } from '@/components/atoms/Text';
import SocialAuthButton from '@/components/social-auth-button';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { login } from '@/routes';
import { Form, Head } from '@inertiajs/react';
import { ChevronLeft, LoaderCircle, Lock, Mail, User } from 'lucide-react';

export default function Register() {
    const handleBack = () => {
        window.history.back();
    };

    return (
        <>
            <Head title="Register" />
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
                                Create account
                            </Heading>
                            <Text size="sm" className="text-stone-400">
                                Start your journey to a cleaner home
                            </Text>
                        </div>
                    </div>

                    {/* Form - with flex-1 to push button to bottom */}
                    <Form
                        {...UserController.store.form()}
                        resetOnSuccess={['password', 'password_confirmation']}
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
                                        icon={User}
                                        type="text"
                                        name="name"
                                        placeholder="Your name"
                                        required
                                        autoFocus
                                        tabIndex={1}
                                        autoComplete="name"
                                        error={errors.name}
                                    />

                                    <Input
                                        icon={Mail}
                                        type="email"
                                        name="email"
                                        placeholder="Email address"
                                        required
                                        tabIndex={2}
                                        autoComplete="email"
                                        error={errors.email}
                                    />

                                    <Input
                                        icon={Lock}
                                        type="password"
                                        name="password"
                                        placeholder="Password (8+ characters)"
                                        required
                                        tabIndex={3}
                                        autoComplete="new-password"
                                        error={errors.password}
                                    />

                                    <Input
                                        icon={Lock}
                                        type="password"
                                        name="password_confirmation"
                                        placeholder="Confirm password"
                                        required
                                        tabIndex={4}
                                        autoComplete="new-password"
                                        error={errors.password_confirmation}
                                    />
                                </div>

                                <div className="mt-auto space-y-4 md:mt-8">
                                    <Button
                                        type="submit"
                                        className="w-full"
                                        tabIndex={5}
                                        disabled={processing}
                                        data-test="register-user-button"
                                        size="lg"
                                    >
                                        {processing && (
                                            <LoaderCircle className="h-4 w-4 animate-spin" />
                                        )}
                                        Create account
                                    </Button>

                                    <Text
                                        size="xs"
                                        className="text-center text-stone-500"
                                    >
                                        By creating an account, you agree to our{' '}
                                        <span className="text-terracotta-400">
                                            Terms
                                        </span>{' '}
                                        and{' '}
                                        <span className="text-terracotta-400">
                                            Privacy Policy
                                        </span>
                                    </Text>

                                    <div className="text-center">
                                        <Text
                                            size="sm"
                                            className="text-stone-400"
                                        >
                                            Already have an account?{' '}
                                            <TextLink
                                                href={login()}
                                                tabIndex={6}
                                            >
                                                Log in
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
