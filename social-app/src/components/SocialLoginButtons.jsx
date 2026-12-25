import { Button } from "@heroui/react";
import { Chrome, Apple, Facebook, Twitter } from "lucide-react";

// Brand icons only exist in older lucide-react versions (we pin 0.468),
// so don't upgrade lucide-react without checking these still exist.
const socialProviders = [
  { name: "Google", Icon: Chrome },
  { name: "Apple", Icon: Apple },
  { name: "Facebook", Icon: Facebook },
  { name: "X", Icon: Twitter },
];

function SocialLoginButtons() {
  return (
    <div className="flex flex-col items-center gap-2">
      <p className="text-xs text-slate-400">or continue with</p>
      <div className="flex gap-3">
        {socialProviders.map(({ name, Icon }) => (
          <Button
            key={name}
            isIconOnly
            variant="light"
            radius="full"
            size="sm"
            aria-label={`Continue with ${name}`}
          >
            <Icon size={18} />
          </Button>
        ))}
      </div>
    </div>
  );
}

export default SocialLoginButtons;
