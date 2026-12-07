import { NavLink } from 'react-router';

export default function Header() {
    const linkClassName = ({ isActive }: { isActive: boolean }) =>
        `rounded-md px-3 py-2 text-sm font-medium transition-colors ${
            isActive
                ? 'bg-blue-100 text-blue-700'
                : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
        }`;

    return (
        <header className="border-b border-gray-200 bg-white shadow-md">
            <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
                <NavLink to="/" end className="text-lg font-bold text-gray-900">
                    Vid2Gif
                </NavLink>
                <nav aria-label="Main navigation" className="flex items-center gap-2">
                    <NavLink to="/" end className={linkClassName}>
                        Video to GIF
                    </NavLink>
                    <NavLink to="/vid-to-mp3" className={linkClassName}>
                        Video to MP3
                    </NavLink>
                </nav>
            </div>
        </header>
    );
}