import { useState } from "react";
import { router } from "@inertiajs/react";
import { ArrowRight } from "lucide-react";

import { Button } from "@/Components/ui/button";
import { Input } from "@/Components/ui/input";
import { Label } from "@/Components/ui/label";
import { Card, CardContent } from "@/Components/ui/card";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    router.visit("/auth/verify-email");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md">
        <CardContent className="px-8 py-10 space-y-6">

          <h1 className="text-2xl font-bold text-center">
            Forgot Password?
          </h1>

          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="space-y-2">
              <Label>Email Address</Label>
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@email.com"
              />
            </div>

            <Button type="submit" className="w-full gap-2">
              Get Reset Code <ArrowRight size={18} />
            </Button>
          </form>

        </CardContent>
      </Card>
    </div>
  );
};

export default ForgotPassword;
