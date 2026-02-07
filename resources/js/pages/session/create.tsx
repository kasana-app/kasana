import SessionController from '@/actions/App/Http/Controllers/SessionController';
import { Input } from '@/components/atoms/Input';
import InputError from '@/components/input-error';
import SocialAuthButton from '@/components/social-auth-button';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import AuthLayout from '@/layouts/auth-layout';
import { register } from '@/routes';
import { request } from '@/routes/password';
import { Form, Head } from '@inertiajs/react';
import { LoaderCircle, Lock, User } from 'lucide-react';

interface LoginProps {
    status?: string;
    canResetPassword: boolean;
}

export default function Login({ status, canResetPassword }: LoginProps) {
    return (
        <AuthLayout
            title="Log in to your account"
            description="Enter your email and password below to log in"
        >
            <Head title="Log in" />

            <Form
                {...SessionController.store.form()}
                resetOnSuccess={['password']}
                className="flex flex-col gap-6"
            >
                {({ processing, errors }) => (
                    <>
                        {/* Social Auth Section */}
                        <div className="flex flex-col gap-3">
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
                        <div className="flex items-center gap-4">
                            <div className="h-px flex-1 bg-border" />
                            <span className="text-sm text-muted-foreground">
                                or
                            </span>
                            <div className="h-px flex-1 bg-border" />
                        </div>

                        {/* Email/Password Form */}
                        <div className="grid gap-6">
                            <div className="grid gap-2">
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
                                <InputError message={errors.email} />
                            </div>

                            <div className="grid gap-2">
                                <div className="flex items-center">
                                    {canResetPassword && (
                                        <TextLink
                                            href={request()}
                                            className="ml-auto text-sm"
                                            tabIndex={5}
                                        >
                                            Forgot password?
                                        </TextLink>
                                    )}
                                </div>
                                <Input
                                    icon={Lock}
                                    type="password"
                                    name="password_confirmation"
                                    placeholder="Confirm password"
                                    required
                                    tabIndex={2}
                                    autoComplete="new-password"
                                    error={errors.password_confirmation}
                                />
                                <InputError message={errors.password} />
                            </div>

                            <div className="flex items-center space-x-3">
                                <Checkbox
                                    id="remember"
                                    name="remember"
                                    tabIndex={3}
                                />
                                <Label htmlFor="remember">Remember me</Label>
                            </div>

                            <Button
                                type="submit"
                                className="mt-4 w-full"
                                tabIndex={4}
                                disabled={processing}
                                data-test="login-button"
                                size="lg"
                            >
                                {processing && (
                                    <LoaderCircle className="h-4 w-4 animate-spin" />
                                )}
                                Log in
                            </Button>
                        </div>

                        <div className="text-center text-sm text-muted-foreground">
                            Don't have an account?{' '}
                            <TextLink href={register()} tabIndex={5}>
                                Sign up
                            </TextLink>
                        </div>
                    </>
                )}
            </Form>

            {status && (
                <div className="mb-4 text-center text-sm font-medium text-green-600">
                    {status}
                </div>
            )}
        </AuthLayout>
    );
}
