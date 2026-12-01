# TPE–Canon Cross-Engine Consistency

TPE 1.1.0 passports were generated with the TPE API and independently imported by Canon. Canon values below come from `calculateCanonicalFourCircles` after the explicit opposite-side mapping. Absolute tolerance is `1e-9 × max(1, |TPE|, |Canon|)`; relative residual is reported separately. The exact 3–4–5 and 6–8–10 fixtures are integer-string TGP passports; 1–100 and 100–1 use TPE continuous float64 passports.

All required shared passport/canonical values must pass; this report compares sides, acute angles, inradius, area, perimeter, semiperimeter, incenter, side touch points and incircle area. TPE passport schema does not serialize Canon exterior square/four-circle/Thales outputs, so those are NOT COMPARABLE from passport data and are not claimed as TPE cross-engine matches.

## 1-100: PASS

| Quantity | TPE | Canon | Absolute residual | Relative residual | Tolerance | Result |
|---|---:|---:|---:|---:|---:|---|
| A | 1 | 1 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| B | 100 | 100 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| C | 100.00499987500625 | 100.00499987500623 | 1.421e-14 | 1.421e-16 | 1e-9 × max(1, magnitudes) | PASS |
| alphaDeg | 0.5729386976834859 | 0.5729386976834859 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| betaDeg | 89.42706130231652 | 89.42706130231652 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| inradius | 0.4975000624968752 | 0.49750006249687523 | 5.551e-17 | 1.116e-16 | 1e-9 × max(1, magnitudes) | PASS |
| area | 50 | 50 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| perimeter | 201.00499987500626 | 201.00499987500623 | 2.842e-14 | 1.414e-16 | 1e-9 × max(1, magnitudes) | PASS |
| semiperimeter | 100.50249993750313 | 100.50249993750312 | 1.421e-14 | 1.414e-16 | 1e-9 × max(1, magnitudes) | PASS |
| incenterX | 0.4975000624968752 | 0.49750006249687523 | 5.551e-17 | 1.116e-16 | 1e-9 × max(1, magnitudes) | PASS |
| incenterY | 0.4975000624968752 | 0.49750006249687523 | 5.551e-17 | 1.116e-16 | 1e-9 × max(1, magnitudes) | PASS |
| tangencyTaX | 0.4975000624968752 | 0.49750006249687523 | 5.551e-17 | 1.116e-16 | 1e-9 × max(1, magnitudes) | PASS |
| tangencyTaY | 0 | 0 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| tangencyTbX | 0 | 0 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| tangencyTbY | 0.4975000624968752 | 0.49750006249687523 | 5.551e-17 | 1.116e-16 | 1e-9 × max(1, magnitudes) | PASS |
| tangencyTcX | 0.9949752518560953 | 0.9949752518560955 | 2.220e-16 | 2.232e-16 | 1e-9 × max(1, magnitudes) | PASS |
| tangencyTcY | 0.5024748143904674 | 0.5024748143904674 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| incircleArea | 0.7775640120755962 | 0.7775640120755964 | 2.220e-16 | 2.856e-16 | 1e-9 × max(1, magnitudes) | PASS |

## 100-1: PASS

| Quantity | TPE | Canon | Absolute residual | Relative residual | Tolerance | Result |
|---|---:|---:|---:|---:|---:|---|
| A | 100 | 100 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| B | 1 | 1 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| C | 100.00499987500625 | 100.00499987500623 | 1.421e-14 | 1.421e-16 | 1e-9 × max(1, magnitudes) | PASS |
| alphaDeg | 89.42706130231652 | 89.42706130231652 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| betaDeg | 0.5729386976834859 | 0.5729386976834859 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| inradius | 0.4975000624968752 | 0.49750006249687523 | 5.551e-17 | 1.116e-16 | 1e-9 × max(1, magnitudes) | PASS |
| area | 50 | 50 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| perimeter | 201.00499987500626 | 201.00499987500623 | 2.842e-14 | 1.414e-16 | 1e-9 × max(1, magnitudes) | PASS |
| semiperimeter | 100.50249993750313 | 100.50249993750312 | 1.421e-14 | 1.414e-16 | 1e-9 × max(1, magnitudes) | PASS |
| incenterX | 0.4975000624968752 | 0.49750006249687523 | 5.551e-17 | 1.116e-16 | 1e-9 × max(1, magnitudes) | PASS |
| incenterY | 0.4975000624968752 | 0.49750006249687523 | 5.551e-17 | 1.116e-16 | 1e-9 × max(1, magnitudes) | PASS |
| tangencyTaX | 0.4975000624968752 | 0.49750006249687523 | 5.551e-17 | 1.116e-16 | 1e-9 × max(1, magnitudes) | PASS |
| tangencyTaY | 0 | 0 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| tangencyTbX | 0 | 0 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| tangencyTbY | 0.4975000624968752 | 0.49750006249687523 | 5.551e-17 | 1.116e-16 | 1e-9 × max(1, magnitudes) | PASS |
| tangencyTcX | 0.5024748143904674 | 0.5024748143904674 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| tangencyTcY | 0.9949752518560953 | 0.9949752518560955 | 2.220e-16 | 2.232e-16 | 1e-9 × max(1, magnitudes) | PASS |
| incircleArea | 0.7775640120755962 | 0.7775640120755964 | 2.220e-16 | 2.856e-16 | 1e-9 × max(1, magnitudes) | PASS |

## 3-4-5: PASS

| Quantity | TPE | Canon | Absolute residual | Relative residual | Tolerance | Result |
|---|---:|---:|---:|---:|---:|---|
| A | 3 | 3 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| B | 4 | 4 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| C | 5 | 5 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| alphaDeg | 36.86989764584402 | 36.86989764584402 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| betaDeg | 53.13010235415598 | 53.13010235415598 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| inradius | 1 | 1 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| area | 6 | 6 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| perimeter | 12 | 12 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| semiperimeter | 6 | 6 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| incenterX | 1 | 1 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| incenterY | 1 | 1 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| tangencyTaX | 1 | 1 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| tangencyTaY | 0 | 0 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| tangencyTbX | 0 | 0 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| tangencyTbY | 1 | 1 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| tangencyTcX | 1.8 | 1.8 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| tangencyTcY | 1.6 | 1.6 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| incircleArea | 3.141592653589793 | 3.141592653589793 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |

## 5-12-13: PASS

| Quantity | TPE | Canon | Absolute residual | Relative residual | Tolerance | Result |
|---|---:|---:|---:|---:|---:|---|
| A | 5 | 5 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| B | 12 | 12 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| C | 13 | 13 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| alphaDeg | 22.619864948040426 | 22.61986494804043 | 3.553e-15 | 1.571e-16 | 1e-9 × max(1, magnitudes) | PASS |
| betaDeg | 67.38013505195957 | 67.38013505195958 | 1.421e-14 | 2.109e-16 | 1e-9 × max(1, magnitudes) | PASS |
| inradius | 2 | 2 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| area | 30 | 30 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| perimeter | 30 | 30 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| semiperimeter | 15 | 15 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| incenterX | 2 | 2 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| incenterY | 2 | 2 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| tangencyTaX | 2 | 2 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| tangencyTaY | 0 | 0 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| tangencyTbX | 0 | 0 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| tangencyTbY | 2 | 2 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| tangencyTcX | 3.8461538461538463 | 3.8461538461538463 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| tangencyTcY | 2.769230769230769 | 2.769230769230769 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| incircleArea | 12.566370614359172 | 12.566370614359172 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |

## 6-8-10: PASS

| Quantity | TPE | Canon | Absolute residual | Relative residual | Tolerance | Result |
|---|---:|---:|---:|---:|---:|---|
| A | 6 | 6 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| B | 8 | 8 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| C | 10 | 10 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| alphaDeg | 36.86989764584402 | 36.86989764584402 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| betaDeg | 53.13010235415598 | 53.13010235415598 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| inradius | 2 | 2 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| area | 24 | 24 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| perimeter | 24 | 24 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| semiperimeter | 12 | 12 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| incenterX | 2 | 2 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| incenterY | 2 | 2 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| tangencyTaX | 2 | 2 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| tangencyTaY | 0 | 0 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| tangencyTbX | 0 | 0 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| tangencyTbY | 2 | 2 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| tangencyTcX | 3.6 | 3.6 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| tangencyTcY | 3.2 | 3.2 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| incircleArea | 12.566370614359172 | 12.566370614359172 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |

## 7-24-25: PASS

| Quantity | TPE | Canon | Absolute residual | Relative residual | Tolerance | Result |
|---|---:|---:|---:|---:|---:|---|
| A | 7 | 7 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| B | 24 | 24 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| C | 25 | 25 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| alphaDeg | 16.26020470831196 | 16.26020470831196 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| betaDeg | 73.73979529168804 | 73.73979529168804 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| inradius | 3 | 3 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| area | 84 | 84 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| perimeter | 56 | 56 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| semiperimeter | 28 | 28 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| incenterX | 3 | 3 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| incenterY | 3 | 3 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| tangencyTaX | 3 | 3 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| tangencyTaY | 0 | 0 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| tangencyTbX | 0 | 0 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| tangencyTbY | 3 | 3 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| tangencyTcX | 5.88 | 5.88 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| tangencyTcY | 3.84 | 3.84 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| incircleArea | 28.274333882308138 | 28.274333882308138 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |

## 8-15-17: PASS

| Quantity | TPE | Canon | Absolute residual | Relative residual | Tolerance | Result |
|---|---:|---:|---:|---:|---:|---|
| A | 8 | 8 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| B | 15 | 15 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| C | 17 | 17 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| alphaDeg | 28.072486935852957 | 28.072486935852957 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| betaDeg | 61.92751306414704 | 61.92751306414704 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| inradius | 3 | 3 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| area | 60 | 60 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| perimeter | 40 | 40 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| semiperimeter | 20 | 20 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| incenterX | 3 | 3 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| incenterY | 3 | 3 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| tangencyTaX | 3 | 3 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| tangencyTaY | 0 | 0 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| tangencyTbX | 0 | 0 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| tangencyTbY | 3 | 3 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| tangencyTcX | 5.647058823529411 | 5.647058823529411 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| tangencyTcY | 4.411764705882353 | 4.411764705882353 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| incircleArea | 28.274333882308138 | 28.274333882308138 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |

## asymmetric-1e-3-250: PASS

| Quantity | TPE | Canon | Absolute residual | Relative residual | Tolerance | Result |
|---|---:|---:|---:|---:|---:|---|
| A | 0.001 | 0.001 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| B | 250 | 250 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| C | 250.000000002 | 250.000000002 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| alphaDeg | 0.00022918311805110697 | 0.00022918311805110697 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| betaDeg | 89.99977081688195 | 89.99977081688195 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| inradius | 0.000499999 | 0.000499999 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| area | 0.125 | 0.125 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| perimeter | 500.001000002 | 500.001000002 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| semiperimeter | 250.000500001 | 250.000500001 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| incenterX | 0.000499999 | 0.000499999 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| incenterY | 0.000499999 | 0.000499999 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| tangencyTaX | 0.000499999 | 0.000499999 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| tangencyTaY | 0 | 0 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| tangencyTbX | 0 | 0 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| tangencyTbY | 0.000499999 | 0.000499999 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| tangencyTcX | 0.000999997999996 | 0.000999997999996 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| tangencyTcY | 0.000500000999996 | 0.000500000999996 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| incircleArea | 7.853950218079362e-7 | 7.853950218079362e-7 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |

## asymmetric-250-1e-3: PASS

| Quantity | TPE | Canon | Absolute residual | Relative residual | Tolerance | Result |
|---|---:|---:|---:|---:|---:|---|
| A | 250 | 250 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| B | 0.001 | 0.001 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| C | 250.000000002 | 250.000000002 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| alphaDeg | 89.99977081688195 | 89.99977081688195 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| betaDeg | 0.00022918311805110697 | 0.00022918311805110697 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| inradius | 0.000499999 | 0.000499999 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| area | 0.125 | 0.125 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| perimeter | 500.001000002 | 500.001000002 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| semiperimeter | 250.000500001 | 250.000500001 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| incenterX | 0.000499999 | 0.000499999 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| incenterY | 0.000499999 | 0.000499999 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| tangencyTaX | 0.000499999 | 0.000499999 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| tangencyTaY | 0 | 0 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| tangencyTbX | 0 | 0 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| tangencyTbY | 0.000499999 | 0.000499999 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| tangencyTcX | 0.000500000999996 | 0.000500000999996 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| tangencyTcY | 0.000999997999996 | 0.000999997999996 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| incircleArea | 7.853950218079362e-7 | 7.853950218079362e-7 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |

## isosceles-1-1-sqrt2: PASS

| Quantity | TPE | Canon | Absolute residual | Relative residual | Tolerance | Result |
|---|---:|---:|---:|---:|---:|---|
| A | 1 | 1 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| B | 1 | 1 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| C | 1.4142135623730951 | 1.4142135623730951 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| alphaDeg | 45 | 45 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| betaDeg | 45 | 45 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| inradius | 0.2928932188134525 | 0.2928932188134525 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| area | 0.5 | 0.5 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| perimeter | 3.414213562373095 | 3.414213562373095 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| semiperimeter | 1.7071067811865475 | 1.7071067811865475 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| incenterX | 0.2928932188134525 | 0.2928932188134525 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| incenterY | 0.2928932188134525 | 0.2928932188134525 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| tangencyTaX | 0.2928932188134525 | 0.2928932188134525 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| tangencyTaY | 0 | 0 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| tangencyTbX | 0 | 0 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| tangencyTbY | 0.2928932188134525 | 0.2928932188134525 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| tangencyTcX | 0.5 | 0.5 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| tangencyTcY | 0.5 | 0.5 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| incircleArea | 0.2695060422263236 | 0.2695060422263236 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |

## large-3e6-4e6: PASS

| Quantity | TPE | Canon | Absolute residual | Relative residual | Tolerance | Result |
|---|---:|---:|---:|---:|---:|---|
| A | 3000000 | 3000000 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| B | 4000000 | 4000000 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| C | 5000000 | 5000000 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| alphaDeg | 36.86989764584402 | 36.86989764584402 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| betaDeg | 53.13010235415598 | 53.13010235415598 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| inradius | 1000000 | 1000000 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| area | 6000000000000 | 6000000000000 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| perimeter | 12000000 | 12000000 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| semiperimeter | 6000000 | 6000000 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| incenterX | 1000000 | 1000000 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| incenterY | 1000000 | 1000000 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| tangencyTaX | 1000000 | 1000000 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| tangencyTaY | 0 | 0 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| tangencyTbX | 0 | 0 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| tangencyTbY | 1000000 | 1000000 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| tangencyTcX | 1800000 | 1800000 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| tangencyTcY | 1600000 | 1600000 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| incircleArea | 3141592653589.793 | 3141592653589.793 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |

## large-continuous-3000000.25-4000000: PASS

| Quantity | TPE | Canon | Absolute residual | Relative residual | Tolerance | Result |
|---|---:|---:|---:|---:|---:|---|
| A | 3000000.25 | 3000000.25 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| B | 4000000 | 4000000 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| C | 5000000.150000004 | 5000000.150000003 | 9.313e-10 | 1.863e-16 | 1e-9 × max(1, magnitudes) | PASS |
| alphaDeg | 36.869899937675136 | 36.86989993767513 | 7.105e-15 | 1.927e-16 | 1e-9 × max(1, magnitudes) | PASS |
| betaDeg | 53.13010006232487 | 53.13010006232487 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| inradius | 1000000.049999998 | 1000000.0499999982 | 2.328e-10 | 2.328e-16 | 1e-9 × max(1, magnitudes) | PASS |
| area | 6000000500000 | 6000000500000 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| perimeter | 12000000.400000004 | 12000000.400000002 | 1.863e-9 | 1.552e-16 | 1e-9 × max(1, magnitudes) | PASS |
| semiperimeter | 6000000.200000002 | 6000000.200000001 | 9.313e-10 | 1.552e-16 | 1e-9 × max(1, magnitudes) | PASS |
| incenterX | 1000000.049999998 | 1000000.0499999982 | 2.328e-10 | 2.328e-16 | 1e-9 × max(1, magnitudes) | PASS |
| incenterY | 1000000.049999998 | 1000000.0499999982 | 2.328e-10 | 2.328e-16 | 1e-9 × max(1, magnitudes) | PASS |
| tangencyTaX | 1000000.049999998 | 1000000.0499999982 | 2.328e-10 | 2.328e-16 | 1e-9 × max(1, magnitudes) | PASS |
| tangencyTaY | 0 | 0 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| tangencyTbX | 0 | 0 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| tangencyTbY | 1000000.049999998 | 1000000.0499999982 | 2.328e-10 | 2.328e-16 | 1e-9 × max(1, magnitudes) | PASS |
| tangencyTcX | 1800000.0659999952 | 1800000.0659999957 | 4.657e-10 | 2.587e-16 | 1e-9 × max(1, magnitudes) | PASS |
| tangencyTcY | 1600000.111999997 | 1600000.1119999974 | 4.657e-10 | 2.910e-16 | 1e-9 × max(1, magnitudes) | PASS |
| incircleArea | 3141592967749.053 | 3141592967749.055 | 1.953e-3 | 6.217e-16 | 1e-9 × max(1, magnitudes) | PASS |

## small-3e-6-4e-6: PASS

| Quantity | TPE | Canon | Absolute residual | Relative residual | Tolerance | Result |
|---|---:|---:|---:|---:|---:|---|
| A | 0.000003 | 0.000003 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| B | 0.000004 | 0.000004 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| C | 0.0000049999999999999996 | 0.0000049999999999999996 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| alphaDeg | 36.86989764584402 | 36.86989764584402 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| betaDeg | 53.13010235415598 | 53.13010235415598 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| inradius | 0.000001 | 0.000001 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| area | 6e-12 | 6e-12 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| perimeter | 0.000012 | 0.000012 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| semiperimeter | 0.000006 | 0.000006 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| incenterX | 0.000001 | 0.000001 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| incenterY | 0.000001 | 0.000001 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| tangencyTaX | 0.000001 | 0.000001 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| tangencyTaY | 0 | 0 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| tangencyTbX | 0 | 0 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| tangencyTbY | 0.000001 | 0.000001 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| tangencyTcX | 0.0000018 | 0.0000018 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| tangencyTcY | 0.0000016 | 0.0000016 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
| incircleArea | 3.1415926535897927e-12 | 3.1415926535897927e-12 | 0.000e+0 | 0.000e+0 | 1e-9 × max(1, magnitudes) | PASS |
