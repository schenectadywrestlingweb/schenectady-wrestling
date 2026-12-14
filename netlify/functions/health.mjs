/**
 * Schenectady Patriots Wrestling — Live Backend Health Monitor (/api/health)
 */

import { getVaultStore, getVaultState } from './_lib/vault-store.mjs';

export default async () => {
  const headers = {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Cache-Control': 'no-store'
  };

  const store = getVaultStore();
  if (!store) {
    return new Response(JSON.stringify({
      ok: true,
      vaultConnected: false,
      schedule: '0 11 * * 1 (weekly, Mondays at 11:00 UTC)',
      checkedAt: new Date().toISOString()
    }), { status: 200, headers });
  }

  let state;
  try {
    state = await getVaultState(store);
  } catch (error) {
    console.error('[health] Vault check failed:', error);
    return new Response(JSON.stringify({
      ok: false,
      vaultConnected: false,
      error: 'Persistent storage health check failed.',
      checkedAt: new Date().toISOString()
    }), { status: 503, headers });
  }
  const totalApprovedDollars = state.donors.approved.reduce((s, d) => s + (Number(d.amount) || 0), 0);

  return new Response(JSON.stringify({
    ok: true,
    vaultConnected: true,
    schedule: '0 11 * * 1 (Weekly, Mondays at 11:00 UTC)',
    cnyLastSyncedAt: state.cnyLatest ? state.cnyLatest.syncedAt : null,
    cnySource: state.cnyLatest ? state.cnyLatest.source : null,
    lastBackupAt: state.backupIndex.length ? state.backupIndex[0].createdAt : null,
    backupCount: state.backupIndex.length,
    approvedDonorCount: state.donors.approved.length,
    pendingPledgeCount: state.donors.pending.length,
    totalApprovedDollars,
    checkedAt: new Date().toISOString()
  }), { status: 200, headers });
};
