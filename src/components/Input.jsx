export default function Input({ label, type, placeholder, ...props }) {
    return (
        <div className="flex flex-col gap-2">
            <label className="text-ink font-medium">{label}</label>
            <input
                type={type}
                placeholder={placeholder}
                className="bg-surface border border-ink-muted placeholder:text-ink-muted focus:outline-none focus:ring-2 focus:ring-blue-500"
                {...props}
            />
        </div>
    );
}
