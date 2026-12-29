import { board } from "tscircuit";

// Board converted from JLC CLI output
// Board outline: 96.5 x 49.5 mm rectangle at (0, 0)

export default function() {
  return (
    <board>
      <boardOutline>
        <rect x={0} y={0} width={96.5} height={49.5} />
      </boardOutline>
      
      {/* Components from JLC CLI */}
      <chip designator="U1" name="CH32V203C8T6" footprint="LQFP-48" />
      <chip designator="U2" name="HT16K33A-28SOP" footprint="SOP-28" />
      <chip designator="U3" name="LSM6DS3TR-C" footprint="LGA-14" />
      <connector designator="U4" name="HX PZ2.54-1x4P ZZ" footprint="HDR-TH_4P-P2.54" />
      <connector designator="USB1" name="TYPE-C 16PIN 2MD(073)" footprint="USB-C-SMD" />
      <fuse designator="F1" name="ASMD1206-075" footprint="1206" />
      <ldo designator="LDO1" name="ME6211C33M5G-N" footprint="SOT-23-5" />
      <led designator="LED1" name="NCD0402R1" footprint="0402" />
      <switch designator="SW1" name="TS-1088-AR02016" footprint="SMD,4x3mm" />
      <crystal designator="X1" name="X322512MSB4SI" footprint="SMD3225-4P" />
    </board>
  );
}