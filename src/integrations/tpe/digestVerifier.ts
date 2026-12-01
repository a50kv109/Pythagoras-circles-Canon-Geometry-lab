type RecordValue = Record<string, any>;

function canonicalStringify(value: unknown): string {
  if (value === null) return 'null';
  if (typeof value === 'boolean') return value ? 'true' : 'false';
  if (typeof value === 'number') return JSON.stringify(Object.is(value, -0) ? 0 : value);
  if (typeof value === 'string') return JSON.stringify(value);
  if (Array.isArray(value)) return `[${value.map(canonicalStringify).join(',')}]`;
  if (typeof value === 'object' && value !== null) {
    const record = value as RecordValue;
    return `{${Object.keys(record).filter((key) => record[key] !== undefined).sort().map((key) => `${JSON.stringify(key)}:${canonicalStringify(record[key])}`).join(',')}}`;
  }
  return JSON.stringify(String(value));
}

async function sha256(value: unknown): Promise<string> {
  const bytes = new TextEncoder().encode(canonicalStringify(value));
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, '0')).join('');
}

export async function verifyTgpDigest(passport: RecordValue): Promise<boolean> {
  try {
    const id = passport.identification;
    const expected = `TGP1-${id.domain === 'CONTINUOUS' ? 'C' : 'D'}-${(await sha256({
      schema: 'tgp.triangle-geometry-passport',
      domain: id.domain,
      externalRef: id.externalRef ?? null,
      tolerance: passport.tolerance ?? null,
      geometry: passport.geometry,
      incircle: passport.incircle,
      classification: passport.classification ?? null,
      provenance: passport.provenance,
    })).slice(0, 16)}`;
    return id.tgpId === expected;
  } catch {
    return false;
  }
}

export async function verifyTpeDigest(passport: RecordValue): Promise<boolean> {
  try {
    const expected = await sha256({
      tgpId: passport.tgpPassport.identification.tgpId,
      inputProvenance: passport.inputProvenance,
      reconstruction: passport.reconstruction,
      canonicalGeometry: passport.canonicalGeometry,
      classification: passport.classification,
      verification: passport.verification,
    });
    return passport.identification.deterministicDigest === expected &&
      passport.reproducibility.deterministicDigest === expected &&
      passport.identification.tgpId === passport.tgpPassport.identification.tgpId;
  } catch {
    return false;
  }
}
