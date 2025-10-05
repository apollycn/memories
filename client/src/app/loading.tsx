import { Spinner } from "@/components/ui/spinner";

function Loading() {
    return (
        <div className="fixed inset-0 flex items-center justify-center bg-white/1 backdrop-blur-sm">
            <Spinner className="size-10" />
        </div>
    );
}

export default Loading;
