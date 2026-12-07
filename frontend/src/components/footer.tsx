export default function Footer() {
    return (
        <footer className="border-t border-gray-200 bg-white">
            <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-6 py-5 text-sm text-gray-500 sm:flex-row">
                <p>&copy; {new Date().getFullYear()} Vid2Gif</p>
                <p>Simple tools to convert your video files.</p>
            </div>
        </footer>
    );
}