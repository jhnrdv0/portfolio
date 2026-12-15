import MainLayout from "../layouts/MainLayout"

function NotFoundPage() {
    return (
        <MainLayout>
            <div className="h-[80vh] flex justify-center items-center flex-col">
                <h1 className="text-5xl">Not Found</h1>
                <a
                    href="/"
                    className="mt-4 rounded-[5px] flex items-center justify-center gap-2 bg-fg hover:bg-fg/90 transition-colors px-4 py-3 text-sm font-medium text-white"
                >
                    Go Back
                </a>
            </div>
        </MainLayout>
    );
}

export default NotFoundPage;