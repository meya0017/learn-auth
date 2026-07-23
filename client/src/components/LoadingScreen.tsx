function LoadingScreen({ message = "Loading..." }: { message?: string }) {
  return (
    <main className="page-shell flex items-center justify-center p-6">
      <div className="card text-center px-8 py-6">
        <p className="text-teal-800 font-medium">{message}</p>
        <p className="text-slate-500 text-sm mt-1">Please wait a moment.</p>
      </div>
    </main>
  );
}

export default LoadingScreen;
