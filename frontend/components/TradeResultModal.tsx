"use client";

import { TeamFit, TradeFairness, TradeResult, TradeSideResult, TradeTeamVerdict } from "@/lib/types";
import styles from "./TradeResultModal.module.css";

const FAIRNESS_LABEL: Record<TradeFairness["verdict"], string> = {
  favorable: "Favorable",
  fair: "Fair",
  unfavorable: "Lopsided",
};

function FairnessBadge({ fairness }: { fairness: TradeFairness }) {
  const cls =
    fairness.verdict === "favorable"
      ? styles.fairnessGood
      : fairness.verdict === "unfavorable"
        ? styles.fairnessBad
        : styles.fairnessNeutral;
  return (
    <span className={`${styles.fairnessBadge} ${cls}`}>
      {FAIRNESS_LABEL[fairness.verdict]} ({fairness.diff > 0 ? "+" : ""}
      {fairness.diff})
    </span>
  );
}

const TEAM_FIT_LABEL: Record<TeamFit["verdict"], string> = {
  would_accept: "Would accept",
  would_reject: "Would reject",
  mixed: "Mixed",
  unknown: "Unknown",
};

function TeamFitSection({ teamFit }: { teamFit: TeamFit }) {
  const cls =
    teamFit.verdict === "would_accept"
      ? styles.fairnessGood
      : teamFit.verdict === "would_reject"
        ? styles.fairnessBad
        : styles.fairnessNeutral;
  return (
    <div className={styles.teamFitBlock}>
      <div className={styles.teamFitLine}>
        <span className={`${styles.fairnessBadge} ${cls}`}>{TEAM_FIT_LABEL[teamFit.verdict]}</span>
        <span className={styles.teamFitDetail}>
          Position: {teamFit.position_fit} · Timeline: {teamFit.timeline_fit ?? "unknown"}
          {teamFit.pick_fit !== "neutral" && <> · Picks: {teamFit.pick_fit}</>}
        </span>
      </div>
      <div className={styles.teamFitReason}>{teamFit.reason}</div>
    </div>
  );
}

function SideCard({
  team,
  before,
  after,
  verdict,
}: {
  team: string;
  before: TradeSideResult;
  after: TradeSideResult;
  verdict: TradeTeamVerdict;
}) {
  const winDelta = after.predicted_win_pct - before.predicted_win_pct;
  const netDelta = after.predicted_net_rating - before.predicted_net_rating;
  const deltaClass = netDelta > 0 ? styles.deltaUp : netDelta < 0 ? styles.deltaDown : styles.deltaFlat;

  return (
    <div className={styles.sideCard}>
      <div className={styles.sideHeader}>
        <div className={styles.sideTeam}>{team}</div>
        <FairnessBadge fairness={verdict.fairness} />
      </div>
      <TeamFitSection teamFit={verdict.team_fit} />
      <div className={styles.sideRow}>
        <div className={styles.sideCol}>
          <span className={styles.sideLabel}>BEFORE</span>
          <span className={styles.sideRecord}>{before.predicted_record}</span>
          <span className={styles.sideSub}>{(before.predicted_win_pct * 100).toFixed(1)}% WIN</span>
        </div>
        <div className={styles.arrow}>→</div>
        <div className={styles.sideCol}>
          <span className={styles.sideLabel}>AFTER</span>
          <span className={styles.sideRecord}>{after.predicted_record}</span>
          <span className={styles.sideSub}>{(after.predicted_win_pct * 100).toFixed(1)}% WIN</span>
        </div>
      </div>
      <div className={`${styles.deltaLine} ${deltaClass}`}>
        NET RTG {netDelta > 0 ? "+" : ""}
        {netDelta.toFixed(1)} &nbsp;·&nbsp; WIN% {winDelta > 0 ? "+" : ""}
        {(winDelta * 100).toFixed(1)}%
      </div>
      <div className={styles.sectionLabel}>TOP-5 AFTER TRADE</div>
      <div className={styles.rosterTable}>
        {after.roster.map((r) => (
          <div key={r.player_id} className={styles.rosterRow}>
            <span className={styles.rosterPos}>{r.primary_position}</span>
            <span className={styles.rosterName}>{r.player_name}</span>
            <span className={styles.rosterTeam}>{r.team}</span>
            <span className={styles.rosterOvr}>{r.rating_overall}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function TradeResultModal({ result, onClose }: { result: TradeResult; onClose: () => void }) {
  const { from_a, from_b } = result.picks_exchanged;

  return (
    <div className={styles.backdrop} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          <span>TRADE IMPACT</span>
          <button type="button" className={styles.closeBtn} onClick={onClose} aria-label="Close">
            ✕
          </button>
        </div>

        <div className={styles.note}>
          Impact modeled on each team&apos;s top-5 talent (auto-selected by rating), not full 15-man depth.
        </div>

        <div className={styles.sidesGrid}>
          <SideCard
            team={result.team_a.team}
            before={result.team_a.before}
            after={result.team_a.after}
            verdict={result.verdict.team_a}
          />
          <SideCard
            team={result.team_b.team}
            before={result.team_b.before}
            after={result.team_b.after}
            verdict={result.verdict.team_b}
          />
        </div>

        {(from_a.length > 0 || from_b.length > 0) && (
          <>
            <div className={styles.sectionLabel}>DRAFT PICKS EXCHANGED</div>
            <div className={styles.picksGrid}>
              <div>
                <div className={styles.picksTeamLabel}>{result.team_a.team} SENDS</div>
                {from_a.length === 0 && <div className={styles.picksNone}>No picks</div>}
                {from_a.map((p) => (
                  <div key={p.id} className={styles.pickRow}>
                    {p.draft_year} R{p.round} {p.is_swap ? "(swap)" : ""} — orig. {p.original_team}
                    {p.protection_note ? ` · ${p.protection_note}` : ""}
                  </div>
                ))}
              </div>
              <div>
                <div className={styles.picksTeamLabel}>{result.team_b.team} SENDS</div>
                {from_b.length === 0 && <div className={styles.picksNone}>No picks</div>}
                {from_b.map((p) => (
                  <div key={p.id} className={styles.pickRow}>
                    {p.draft_year} R{p.round} {p.is_swap ? "(swap)" : ""} — orig. {p.original_team}
                    {p.protection_note ? ` · ${p.protection_note}` : ""}
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
