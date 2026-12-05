// The small schematics beside each case on the home page. Grey until hovered.
// Classes: b = white box, k = ink box, r = red, g = grey bar, l = line, x = dashed line.

export type ThumbName = 'program' | 'di' | 'ava' | 'ds' | 'ph'

export function Thumb({ name }: { name: ThumbName }) {
  return (
    <svg className="th" viewBox="0 0 220 140">
      {name === 'program' && (
        <>
          <rect className="b" x="6" y="57" width="34" height="26" />
          <path className="l" d="M40 70h12M52 70l14-32M52 70h14M52 70l14 32" />
          <rect className="r" x="66" y="27" width="40" height="22" />
          <rect className="b" x="66" y="59" width="40" height="22" />
          <rect className="b" x="66" y="91" width="40" height="22" />
          <path className="l" d="M106 38h16" />
          <rect className="b" x="122" y="27" width="36" height="22" />
          <path className="l" d="M158 38h12" />
          <rect className="b" x="170" y="21" width="44" height="34" />
          <rect className="g" x="176" y="29" width="30" height="4" />
          <rect className="g" x="176" y="37" width="22" height="4" />
          <path className="x" d="M192 55v38h-40" />
          <rect className="x" x="122" y="83" width="30" height="20" />
        </>
      )}
      {name === 'di' && (
        <>
          <rect className="b" x="6" y="27" width="44" height="12" />
          <rect className="b" x="6" y="45" width="44" height="12" />
          <rect className="b" x="6" y="63" width="44" height="12" />
          <rect className="b" x="6" y="81" width="44" height="12" />
          <path className="l" d="M50 61h12" />
          <rect className="b" x="62" y="31" width="52" height="30" />
          <rect className="g" x="68" y="39" width="38" height="4" />
          <rect className="g" x="68" y="47" width="28" height="4" />
          <rect className="b" x="62" y="71" width="52" height="30" />
          <rect className="g" x="68" y="79" width="40" height="4" />
          <path className="l" d="M114 46l14 14M114 86l14-14" />
          <rect className="b" x="128" y="45" width="40" height="42" />
          <rect className="g" x="134" y="53" width="28" height="4" />
          <rect className="g" x="134" y="62" width="28" height="4" />
          <rect className="g" x="134" y="71" width="20" height="4" />
          <path className="l" d="M168 66h10" />
          <rect className="k" x="178" y="49" width="36" height="34" />
          <rect className="r" x="184" y="72" width="10" height="4" />
        </>
      )}
      {name === 'ava' && (
        <>
          <rect className="b" x="6" y="18" width="80" height="26" />
          <rect className="b" x="6" y="57" width="80" height="26" />
          <rect className="b" x="6" y="96" width="80" height="26" />
          <rect className="g" x="14" y="27" width="40" height="6" />
          <rect className="r" x="14" y="66" width="52" height="6" />
          <rect className="g" x="14" y="105" width="30" height="6" />
          <path className="l" d="M86 31l40 39M86 70h40M86 109l40-39" />
          <rect className="k" x="126" y="45" width="88" height="50" />
        </>
      )}
      {name === 'ds' && (
        <>
          <rect className="r" x="10" y="20" width="26" height="26" />
          <rect className="k" x="40" y="20" width="26" height="26" />
          <rect className="g" x="70" y="20" width="26" height="26" />
          <rect className="b" x="10" y="56" width="86" height="12" />
          <rect className="b" x="10" y="74" width="60" height="12" />
          <rect className="b" x="10" y="92" width="72" height="22" />
          <path className="l" d="M104 68h18" />
          <rect className="b" x="122" y="24" width="92" height="92" />
          <rect className="g" x="130" y="34" width="50" height="5" />
          <rect className="g" x="130" y="46" width="70" height="4" />
          <rect className="g" x="130" y="55" width="62" height="4" />
          <rect className="g" x="130" y="64" width="66" height="4" />
          <rect className="k" x="130" y="90" width="40" height="14" />
        </>
      )}
      {name === 'ph' && (
        <>
          <rect className="x" x="8" y="8" width="204" height="124" />
          <path className="x" d="M8 8l204 124M212 8L8 132" />
        </>
      )}
    </svg>
  )
}
