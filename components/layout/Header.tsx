import { NotificationPanel } from "./NotificationPanel";
import { SearchInput } from "./SearchInput";
import { UserProfileMenu } from "./UserProfileMenu";

export function Header({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <header className="flex flex-col gap-5 px-4 py-6 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
      <div className="pl-14 lg:pl-0">
        <h1 className="text-3xl font-semibold tracking-tight text-ink">{title}</h1>
        <p className="mt-1 text-sm text-slate-500">{subtitle}</p>
      </div>
      <div className="flex items-center gap-3">
        {/* <SearchInput /> */}
        <NotificationPanel />
        <UserProfileMenu />
      </div>
    </header>
  );
}
