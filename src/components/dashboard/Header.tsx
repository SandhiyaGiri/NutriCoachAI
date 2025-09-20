import type { FC } from 'react';
import { Logo } from '@/components/icons';
import { getUser } from '@/services/user';

const Header: FC = () => {
  const user = getUser();
  return (
    <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background px-4 md:px-6">
      <div className="flex items-center gap-2">
        <Logo className="h-8 w-8 text-primary" />
        <span className="text-xl font-semibold text-primary">NutriCoachAI</span>
      </div>
      <div className="ml-auto flex flex-col items-end">
        <p className="text-sm font-medium text-foreground">
          Hello, {user.name}!
        </p>
        <p className="text-xs text-muted-foreground">
          How can I assist you today?
        </p>
      </div>
    </header>
  );
};

export default Header;
