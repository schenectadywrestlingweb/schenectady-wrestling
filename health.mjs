/**
 * Schenectady Patriots Wrestling — Operational health monitor (/api/health).
 * Financial summary fields are returned only to a caller with a valid Coach PIN.
 */

import { getVaultStore, getVaultState } from './_lib/vault-store.mjs';
import { coachPinIsConfigured, isValidCoachPin } from './_lib/coach-auth.mjs';

export default async (req) => {
  const headers = {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, OPTIONS',
    'Access-Control-Allow-Headers': 'X-Coach-Pin',
    'Vary': 'X-Coach-Pin',
    'Cache-Control': 'no-store'
  };
  if (req?.method === 'OPTIONS') return new Response('', { status: 204, headers });
  if (req?.method && req.method !== 'GET') {
    return new Response(JSON.stringify({ ok: false, error: 'Method not allowed.' }), { status: 405, headers });
  }

  const store = await getVaultStore();
  if (!store) {
    return new Response(JSON.stringify({
      ok: true,
      vaultConnected: false,
      schedule: 'Weekly cloud backup; public CNY feed refreshes every four hours via GitHub Actions.',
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

  const payload = {
    ok: true,
    vaultConnected: true,
    schedule: 'Weekly cloud backup; public CNY feed refreshes every four hours via GitHub Actions.',
    cnyLastSyncedAt: state.cnyLatest?.syncedAt || null,
    cnySource: state.cnyLatest?.source || null,
    cnyBoutRows: Array.isArray(state.cnyLatest?.bouts) ? state.cnyLatest.bouts.length : 0,
    lastBackupAt: state.backupIndex.length ? state.backupIndex[0].createdAt : null,
    backupCount: state.backupIndex.length,
    checkedAt: new Date().toISOString()
  };

  const coachAuthorized = coachPinIsConfigured() && isValidCoachPin(req?.headers?.get('x-coach-pin'));
  if (coachAuthorized) {
    payload.coachAccess = true;
    payload.approvedDonorCount = state.donors.approved.length;
    payload.pendingPledgeCount = state.donors.pending.length;
    payload.totalApprovedDollars = state.donors.approved.reduce((sum, donor) => sum + (Number(donor.amount) || 0), 0);
  } else {
    payload.coachAccess = false;
  }

  return new Response(JSON.stringify(payload), { status: 200, headers });
};
