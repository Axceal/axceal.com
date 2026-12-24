    export function BackIcon({ className, width = "24", height = "12" }: { className?: string; width?: string | number; height?: string | number; }) {
        return (
            <div className={`group relative inline-flex items-center justify-center shrink-0 ${className || ""}`}>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full transition-colors group-hover:bg-[#f1f1f1]" />
                <svg
                    className="relative"
                    width={width}
                    height={height}
                    viewBox="0 0 28 14"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path
                        d="M5.09564 1.25L1.25 4.99944L5.09564 8.74887"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        stroke="currentColor"
                    />
                    <path
                        d="M2.21191 5H19.8802C23.4114 5 26.2504 7.89037 26.2504 11.3281V12.4999"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        stroke="currentColor"
                    />
                </svg>
            </div>
        );
    }
