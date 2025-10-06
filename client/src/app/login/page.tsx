import { Button } from "@/components/ui/button";
import {
    Card,
    CardHeader,
    CardTitle,
    CardDescription,
    CardContent,
    CardFooter,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

function Login() {
    return (
        <div className="flex items-center justify-center min-h-screen">
            <Card className="w-full max-w-sm drop-shadow-[0_0_100px_white]/80 backdrop-blur-md bg-white/10 border-white/30">
                <CardHeader>
                    <CardTitle>Login to your account</CardTitle>
                    <CardDescription>
                        Enter your email below to login to your account
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form>
                        <div className="flex flex-col gap-6">
                            <div className="grid gap-2">
                                <Label htmlFor="email">Email</Label>
                                <Input
                                    id="email"
                                    type="email"
                                    placeholder="email@example.com"
                                    required
                                />
                            </div>
                            <div className="grid gap-2">
                                <div className="flex items-center">
                                    <Label htmlFor="password">Password</Label>
                                    <a
                                        href="#"
                                        className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                                    >
                                        Forgot your password?
                                    </a>
                                </div>
                                <Input id="password" type="password" required />
                            </div>
                        </div>
                    </form>
                </CardContent>
                <CardFooter className="flex-col gap-2">
                    <Button type="submit" className="w-full cursor-pointer">
                        Login
                    </Button>
                    <Button variant="outline" className="w-full cursor-pointer">
                        Login with Google
                    </Button>

                    <div className="w-full pt-5 grid gap-2">
                        <Button
                            variant="link"
                            className="w-full text-neutral-400 cursor-pointer"
                        >
                            No account? Register here.
                        </Button>
                    </div>
                </CardFooter>
            </Card>
        </div>
    );
}

export default Login;
