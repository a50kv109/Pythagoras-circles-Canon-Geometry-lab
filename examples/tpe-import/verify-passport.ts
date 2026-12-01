import { readFileSync } from 'node:fs';
import { importTrianglePassport, mapPassportToCanon } from '../../src/integrations/tpe/index.ts';

const raw = JSON.parse(readFileSync(new URL('../../src/integrations/tpe/fixtures/3-4-5.tpe-1.1.json', import.meta.url), 'utf8'));
const result = await importTrianglePassport(raw);
if (!result.triangle || result.diagnostics.status !== 'UNIQUE' || result.diagnostics.digestValid !== true || !result.diagnostics.mathematicalValid) {
  throw new Error(`Passport rejected: ${result.diagnostics.errors.join('; ')}`);
}
const mapped = mapPassportToCanon(result.triangle);
console.log(JSON.stringify({ status: result.diagnostics.status, tgpDigest: result.diagnostics.tgpDigestValid, tpeDigest: result.diagnostics.tpeDigestValid, math: result.diagnostics.mathematicalValid, sides: [mapped.canonical.triangle.sideA, mapped.canonical.triangle.sideB, mapped.canonical.triangle.sideC], inradius: mapped.canonical.incircleKi.radius, area: mapped.canonical.triangle.triangleArea }, null, 2));
