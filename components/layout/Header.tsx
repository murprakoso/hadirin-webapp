import { Bell } from "lucide-react";

interface HeaderProps {
  name?: string;
}

export default function Header({
  name = "User",
}: HeaderProps) {
  return (
    <header className="flex items-center justify-between py-6">

      <div>
        <p className="text-sm text-gray-500">
          Selamat pagi 👋
        </p>

        <h1 className="text-xl font-semibold text-text">
          {name}
        </h1>
      </div>


      <button
        className="
          flex h-10 w-10
          items-center justify-center
          rounded-full
          bg-white
          shadow-sm
        "
      >
        <Bell
          size={20}
          className="text-text"
        />
      </button>

    </header>
  );
}