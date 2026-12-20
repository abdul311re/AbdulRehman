export default function Loader() {
    return (
      <div className="flex min-h-[60vh] w-full items-center justify-center bg-[#FEFDFD]">
        <div className="relative h-14 w-14 animate-spin">
          <span className="absolute left-1/2 top-0 h-4 w-4 -translate-x-1/2 rounded-full bg-[#62324D]" />
          <span className="absolute right-0 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full bg-[#CBA6BC]" />
          <span className="absolute bottom-0 left-1/2 h-4 w-4 -translate-x-1/2 rounded-full bg-[#424040]" />
          <span className="absolute left-0 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full bg-[#F1E7E0]" />
        </div>
      </div>
    );
  }