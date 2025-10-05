import { useEffect } from "react";

export default function CustomCursor() {
    useEffect(() => {
        const cursor = document.getElementById("cursor");

        const moveCursor = (e: MouseEvent) => {
            if (cursor) {
                cursor.style.top = e.clientY + "px";
                cursor.style.left = e.clientX + "px";
            }
        };

        document.addEventListener("mousemove", moveCursor);

        return () => {
            document.removeEventListener("mousemove", moveCursor);
        };
    }, []);

    return (
        <div
            id="cursor"
            className="fixed top-0 left-0 w-[40px] h-[40px] border-1 border-gray-400 rounded-full pointer-events-none transform -translate-x-1/2 -translate-y-1/2 z-[9999]"
        ></div>
    );
}
