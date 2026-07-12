const sizeMap = {
  sm: "h-5 w-5 border-2",
  md: "h-9 w-9 border-[3px]",
  lg: "h-14 w-14 border-4",
};

const LoadingSpinner = ({ size = "md", fullScreen = false, label = "Loading" }) => {
  const spinner = (
    <div
      role="status"
      aria-label={label}
      className={`${sizeMap[size]} rounded-full border-slate-200 border-t-amber-500 animate-spin`}
    />
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-sm">
        {spinner}
      </div>
    );
  }

  return <div className="flex items-center justify-center py-10">{spinner}</div>;
};

export default LoadingSpinner;