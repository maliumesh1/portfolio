function Box({ name, role }: { name: string; role: string }) {
  return (
    <div className="glass w-44 rounded-xl px-4 py-3 text-center">
      <p className="text-sm font-semibold text-bone">{name}</p>
      <p className="text-[10px] uppercase tracking-[0.2em] text-mist">{role}</p>
    </div>
  );
}

const Arrow = () => (
  <span aria-hidden className="text-xl text-crimson-2">
    <span className="hidden sm:inline">→</span>
    <span className="sm:hidden">↓</span>
  </span>
);

export default function SystemDiagram() {
  return (
    <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
      <Box name="React" role="Frontend" />
      <Arrow />
      <Box name="Spring Boot" role="REST API · Security" />
      <Arrow />
      <div className="flex flex-col gap-3">
        <Box name="PostgreSQL" role="Database" />
        <Box name="Razorpay" role="Payment gateway" />
      </div>
    </div>
  );
}
