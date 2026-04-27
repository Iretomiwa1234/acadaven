import { Head, useForm } from "@inertiajs/react";
import { ArrowRight } from "lucide-react";

import { Button } from "../../Components/ui/button";
import { Input } from "../../Components/ui/input";
import { Label } from "../../Components/ui/label";
import { Card, CardContent } from "../../Components/ui/card";

const ForgotPassword = ({ status }) => {
  const { data, setData, post, processing, errors } = useForm({
    email: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    post(route("password.email"));
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <Head title="Forgot Password" />
      <Card className="w-full max-w-md">
        <CardContent className="px-8 py-10 space-y-6">

          <h1 className="text-2xl font-bold text-center">
            Forgot Password?
          </h1>

          {status && (
            <div className="text-sm font-medium text-green-600 text-center">
              {status}
            </div>
          )}

          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="space-y-2">
              <Label>Email Address</Label>
              <Input
                type="email"
                value={data.email}
                onChange={(e) => setData("email", e.target.value)}
                placeholder="name@email.com"
              />
              {errors.email && (
                <p className="text-sm text-destructive">{errors.email}</p>
              )}
            </div>

            <Button type="submit" className="w-full gap-2" disabled={processing}>
              {processing ? "Sending..." : "Get Reset Link"} <ArrowRight size={18} />
            </Button>
          </form>

        </CardContent>
      </Card>
    </div>
  );
};

export default ForgotPassword;
