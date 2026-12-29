// Compact, valid Bodymovin/Lottie v5 JSON animations rendered via lottie-web (SVG renderer)

function hexToRgb01(hex: string): [number, number, number, number] {
  const h = hex.replace("#", "");
  const r = parseInt(h.slice(0, 2), 16) / 255;
  const g = parseInt(h.slice(2, 4), 16) / 255;
  const b = parseInt(h.slice(4, 6), 16) / 255;
  return [r, g, b, 1];
}

export function createFizzBubblesLottie(colors = ["#195e1c", "#f15b40", "#e72f63", "#2b3d73"]) {
  const makeBubble = (
    ind: number,
    nm: string,
    x: number,
    size: number,
    color: string,
    startOp: number,
    delay: number
  ) => ({
    ddd: 0,
    ind,
    ty: 4,
    nm,
    sr: 1,
    ks: {
      o: {
        a: 1,
        k: [
          { t: delay, s: [0], e: [startOp], i: { x: [0.4], y: [1] }, o: { x: [0.6], y: [0] } },
          { t: delay + 25, s: [startOp], e: [0], i: { x: [0.4], y: [1] }, o: { x: [0.6], y: [0] } },
          { t: delay + 55, s: [0] },
        ],
      },
      r: { a: 0, k: 0 },
      p: {
        a: 1,
        k: [
          { t: delay, s: [x, 128, 0], e: [x + (ind % 2 === 0 ? 8 : -8), 24, 0], i: { x: [0.3], y: [1] }, o: { x: [0.6], y: [0] } },
          { t: delay + 55, s: [x + (ind % 2 === 0 ? 8 : -8), 24, 0] },
        ],
      },
      a: { a: 0, k: [0, 0, 0] },
      s: {
        a: 1,
        k: [
          { t: delay, s: [40, 40, 100], e: [115, 115, 100], i: { x: [0.4], y: [1] }, o: { x: [0.6], y: [0] } },
          { t: delay + 55, s: [115, 115, 100] },
        ],
      },
    },
    shapes: [
      {
        ty: "gr",
        it: [
          { ty: "el", p: { a: 0, k: [0, 0] }, s: { a: 0, k: [size, size] }, nm: "Ellipse" },
          { ty: "fl", c: { a: 0, k: hexToRgb01(color) }, o: { a: 0, k: 100 }, r: 1, nm: "Fill" },
          { ty: "tr", p: { a: 0, k: [0, 0] }, a: { a: 0, k: [0, 0] }, s: { a: 0, k: [100, 100] }, r: { a: 0, k: 0 }, o: { a: 0, k: 100 } },
        ],
        nm: "BubbleGroup",
      },
    ],
    ip: 0,
    op: 90,
    st: 0,
    bm: 0,
  });

  return {
    v: "5.7.4",
    fr: 30,
    ip: 0,
    op: 90,
    w: 160,
    h: 160,
    nm: "CandrynksFizz",
    ddd: 0,
    assets: [],
    layers: [
      makeBubble(1, "B1", 56, 26, colors[0], 100, 0),
      makeBubble(2, "B2", 82, 34, colors[1], 100, 12),
      makeBubble(3, "B3", 108, 22, colors[2], 100, 22),
      makeBubble(4, "B4", 68, 18, colors[3], 100, 30),
      makeBubble(5, "B5", 96, 28, colors[0], 95, 8),
      makeBubble(6, "B6", 46, 16, colors[2], 95, 18),
    ],
  };
}

export function createSpinningStarLottie(color = "#195e1c") {
  return {
    v: "5.7.4",
    fr: 30,
    ip: 0,
    op: 90,
    w: 120,
    h: 120,
    nm: "SpinningStar",
    ddd: 0,
    assets: [],
    layers: [
      {
        ddd: 0,
        ind: 1,
        ty: 4,
        nm: "Star",
        sr: 1,
        ks: {
          o: { a: 0, k: 100 },
          r: {
            a: 1,
            k: [
              { t: 0, s: [0], e: [360], i: { x: [0.5], y: [1] }, o: { x: [0.5], y: [0] } },
              { t: 90, s: [360] },
            ],
          },
          p: { a: 0, k: [60, 60, 0] },
          a: { a: 0, k: [0, 0, 0] },
          s: {
            a: 1,
            k: [
              { t: 0, s: [92, 92, 100], e: [108, 108, 100], i: { x: [0.4], y: [1] }, o: { x: [0.6], y: [0] } },
              { t: 45, s: [108, 108, 100], e: [92, 92, 100], i: { x: [0.4], y: [1] }, o: { x: [0.6], y: [0] } },
              { t: 90, s: [92, 92, 100] },
            ],
          },
        },
        shapes: [
          {
            ty: "gr",
            it: [
              {
                ty: "sr",
                sy: 1,
                d: 1,
                pt: { a: 0, k: 4 },
                p: { a: 0, k: [0, 0] },
                r: { a: 0, k: 0 },
                ir: { a: 0, k: 14 },
                is: { a: 0, k: 0 },
                or: { a: 0, k: 44 },
                os: { a: 0, k: 0 },
              },
              { ty: "fl", c: { a: 0, k: hexToRgb01(color) }, o: { a: 0, k: 100 }, r: 1 },
              { ty: "tr", p: { a: 0, k: [0, 0] }, a: { a: 0, k: [0, 0] }, s: { a: 0, k: [100, 100] }, r: { a: 0, k: 0 }, o: { a: 0, k: 100 } },
            ],
          },
        ],
        ip: 0,
        op: 90,
        st: 0,
        bm: 0,
      },
    ],
  };
}

export function createWavePulseLottie(color = "#195e1c") {
  return {
    v: "5.7.4",
    fr: 30,
    ip: 0,
    op: 60,
    w: 140,
    h: 100,
    nm: "WavePulse",
    ddd: 0,
    assets: [],
    layers: [
      {
        ddd: 0,
        ind: 1,
        ty: 4,
        nm: "Ring1",
        sr: 1,
        ks: {
          o: { a: 0, k: 100 },
          r: {
            a: 1,
            k: [
              { t: 0, s: [-6], e: [6], i: { x: [0.4], y: [1] }, o: { x: [0.6], y: [0] } },
              { t: 30, s: [6], e: [-6], i: { x: [0.4], y: [1] }, o: { x: [0.6], y: [0] } },
              { t: 60, s: [-6] },
            ],
          },
          p: { a: 0, k: [70, 50, 0] },
          a: { a: 0, k: [0, 0, 0] },
          s: { a: 0, k: [100, 100, 100] },
        },
        shapes: [
          {
            ty: "gr",
            it: [
              {
                ty: "sh",
                d: 1,
                ks: {
                  a: 0,
                  k: {
                    i: [[0, 0], [-22, 0], [0, 0]],
                    o: [[22, 0], [22, 0], [0, 0]],
                    v: [[-42, 16], [0, 0], [42, -16]],
                    c: false,
                  },
                },
              },
              {
                ty: "st",
                c: { a: 0, k: hexToRgb01(color) },
                o: { a: 0, k: 100 },
                w: { a: 0, k: 16 },
                lc: 1,
                lj: 2,
              },
              { ty: "tr", p: { a: 0, k: [0, 0] }, a: { a: 0, k: [0, 0] }, s: { a: 0, k: [100, 100] }, r: { a: 0, k: 0 }, o: { a: 0, k: 100 } },
            ],
          },
        ],
        ip: 0,
        op: 60,
        st: 0,
        bm: 0,
      },
    ],
  };
}

export function createOrbitDotsLottie(color = "#2b3d73") {
  const dots = Array.from({ length: 8 }).map((_, i) => {
    const angle = (i / 8) * Math.PI * 2;
    return {
      ty: "gr",
      it: [
        { ty: "el", p: { a: 0, k: [Math.cos(angle) * 32, Math.sin(angle) * 32] }, s: { a: 0, k: [16, 16] } },
        { ty: "fl", c: { a: 0, k: hexToRgb01(color) }, o: { a: 0, k: 100 }, r: 1 },
        { ty: "tr", p: { a: 0, k: [0, 0] }, a: { a: 0, k: [0, 0] }, s: { a: 0, k: [100, 100] }, r: { a: 0, k: 0 }, o: { a: 0, k: 100 } },
      ],
    };
  });

  return {
    v: "5.7.4",
    fr: 30,
    ip: 0,
    op: 120,
    w: 120,
    h: 120,
    nm: "OrbitDots",
    ddd: 0,
    assets: [],
    layers: [
      {
        ddd: 0,
        ind: 1,
        ty: 4,
        nm: "Dots",
        sr: 1,
        ks: {
          o: { a: 0, k: 100 },
          r: {
            a: 1,
            k: [
              { t: 0, s: [0], e: [360], i: { x: [1], y: [1] }, o: { x: [0], y: [0] } },
              { t: 120, s: [360] },
            ],
          },
          p: { a: 0, k: [60, 60, 0] },
          a: { a: 0, k: [0, 0, 0] },
          s: { a: 0, k: [100, 100, 100] },
        },
        shapes: dots,
        ip: 0,
        op: 120,
        st: 0,
        bm: 0,
      },
    ],
  };
}
