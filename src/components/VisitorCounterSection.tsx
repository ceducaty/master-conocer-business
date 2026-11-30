import { Users } from 'lucide-react';
import { useEffect, useState } from 'react';

const VISIT_COUNT_KEY = 'mcb_landing_visit_count_v1';
const VISIT_SESSION_MARK_KEY = 'mcb_landing_visit_counted_session_v1';

export function VisitorCounterSection() {
  const [visitCount, setVisitCount] = useState<number>(1);

  useEffect(() => {
    try {
      const storedRaw = window.localStorage.getItem(VISIT_COUNT_KEY);
      const parsedStored = storedRaw ? parseInt(storedRaw, 10) : 0;
      const baseCount = Number.isFinite(parsedStored) && parsedStored > 0 ? parsedStored : 0;

      const alreadyCountedThisSession = window.sessionStorage.getItem(VISIT_SESSION_MARK_KEY);
      if (alreadyCountedThisSession && baseCount > 0) {
        setVisitCount(baseCount);
        return;
      }

      const nextCount = baseCount + 1;
      window.localStorage.setItem(VISIT_COUNT_KEY, String(nextCount));
      window.sessionStorage.setItem(VISIT_SESSION_MARK_KEY, '1');
      setVisitCount(nextCount);
    } catch {
      setVisitCount(1);
    }
  }, []);

  const formattedCount = new Intl.NumberFormat('es-MX').format(visitCount);

  return (
    <section
      aria-label="Contador de visitas"
      className="border-t border-[#1B2E2A]/12 bg-[#F6F8F7] py-14 sm:py-16"
    >
      <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#1B2E2A] text-white">
          <Users className="h-6 w-6 text-[#79C42B]" aria-hidden="true" />
        </div>

        <p className="mt-5 font-display text-4xl font-extrabold tracking-tight text-[#1B2E2A] tabular-nums sm:text-5xl">
          {formattedCount}
        </p>

        <h2 className="mx-auto mt-3 max-w-3xl text-xl leading-snug font-extrabold tracking-tight text-[#1B2E2A] sm:text-2xl lg:text-3xl">
          Personas Interesadas en desarrollar un proyecto empresarial certificando competencias
          laborales
        </h2>
      </div>
    </section>
  );
}
