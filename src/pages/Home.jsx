export default function Home() {
    return (
        <div className="flex min-h-[50vh] items-center justify-center bg-primary flex-col gap-4">
            {/* Make a simple section for now: Welcome to form craft and start now */}
            <h1 className="text-4xl font-bold text-white">
                Welcome to Form Craft
            </h1>
            <p className="text-lg text-gray-400">
                Start building your forms now!
            </p>
            <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
                Start Now
            </button>
        </div>
    );
}
