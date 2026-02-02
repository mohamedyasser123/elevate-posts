

const MainLayout = ({ children }) => {
  return (
    <div className="min-h-screen bg-[url('/bg.jpg')] bg-[length:100vw] bg-no-repeat bg-top">
      <div className="min-h-screen bg-black/40 flex justify-center items-start py-10">
        <div className="w-full max-w-7xl px-6 min-h-[80vh]">
          <header className="bg-slate-400/80 backdrop-blur-md rounded-xl px-6 py-4 flex items-center justify-between mb-8">
            <h2 className="font-semibold text-white">Elevate</h2>
            <h1 className="font-semibold text-white text-lg">
              Frontend Advanced Bootcamp Task
            </h1>
          </header>
          <main className="bg-white/80 backdrop-blur-md rounded-2xl shadow-xl p-8">
            {children}
          </main>

        </div>
      </div>
    </div>
  );
};

export default MainLayout;
