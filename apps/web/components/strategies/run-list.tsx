import { ArrowDownRight, ArrowUpRight, SkipForward } from 'lucide-react';
import { time, type StrategyRun } from '@pass/api-client';
import { rejectReason } from '@/lib/order-text';
import { runText } from '@/lib/strategy-text';

/** 실행 기록: what each strategy decided, newest first, with the refusal in words. */
export function RunList({ runs }: { runs: StrategyRun[] }) {
  return (
    <section className="panel" aria-labelledby="strategy-runs-title">
      <h2 id="strategy-runs-title" className="section-title">
        실행 기록
      </h2>
      {runs.length === 0 ? (
        <p className="muted-note">아직 실행한 적이 없어요. 켜 둔 전략이 조건에 닿으면 여기에 남아요</p>
      ) : (
        <ul className="row-list">
          {runs.map((run) => {
            const { title, detail } = runText(run);
            const Icon = run.kind === 'SKIP' ? SkipForward : run.kind === 'BUY' ? ArrowUpRight : ArrowDownRight;
            return (
              <li key={run.id} className="run-item">
                <span className="icon-tile" aria-hidden="true">
                  <Icon />
                </span>
                <div className="run-main">
                  <strong>{run.strategyName ?? '지운 전략'}</strong>
                  <span>
                    {title} · {detail}
                  </span>
                  {run.rejectCode && <span className="run-why">{rejectReason(run.rejectCode)}</span>}
                </div>
                <time className="run-time" dateTime={run.createdAt}>
                  {time(run.createdAt)}
                </time>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
