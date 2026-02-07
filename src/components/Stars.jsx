export default function Stars() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {Array.from({ length: 100 }).map((_, i) => (
        <span
          key={i}
          className="absolute w-[2px] h-[2px] bg-white rounded-full opacity-80 animate-pulse"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
          }}
        />
      ))}
    </div>
  );
}
