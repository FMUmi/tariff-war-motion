import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

type Reason = {
  rank: number;
  cn: string;
  en: string;
  x: number;
  y: number;
  w: number;
  h: number;
  tone: "red" | "yellow" | "dark";
};

const reasons: Reason[] = [
  {
    rank: 1,
    cn: "逆转贸易逆差",
    en: "Ease the Trade Deficit",
    x: 98,
    y: 340,
    w: 700,
    h: 150,
    tone: "red",
  },
  {
    rank: 2,
    cn: "增加政府收入",
    en: "Increase Government Revenue",
    x: 920,
    y: 332,
    w: 830,
    h: 158,
    tone: "yellow",
  },
  {
    rank: 3,
    cn: "制造业回流",
    en: "Reshore Manufacturing",
    x: 98,
    y: 540,
    w: 700,
    h: 150,
    tone: "dark",
  },
  {
    rank: 4,
    cn: "国家安全",
    en: "National Security",
    x: 920,
    y: 548,
    w: 830,
    h: 158,
    tone: "dark",
  },
  {
    rank: 5,
    cn: "和各国谈判",
    en: "Negotiate With Countries",
    x: 98,
    y: 738,
    w: 700,
    h: 150,
    tone: "dark",
  },
];

const clamp = (value: number) => Math.max(0, Math.min(1, value));

const colorFor = (tone: Reason["tone"], active: number) => {
  if (tone === "red") {
    return `linear-gradient(135deg, rgba(140,38,38,${0.72 + active * 0.22}), rgba(70,18,22,${0.68 + active * 0.2}))`;
  }

  if (tone === "yellow") {
    return `linear-gradient(135deg, rgba(255,255,214,${0.75 + active * 0.2}), rgba(248,245,103,${0.78 + active * 0.18}))`;
  }

  return "linear-gradient(135deg, rgba(11,13,15,0.38), rgba(0,0,0,0.5))";
};

const CrossMark: React.FC<{ progress: number }> = ({ progress }) => {
  const pop = interpolate(progress, [0, 0.72, 1], [0.2, 1.16, 1], {
    easing: Easing.out(Easing.back(1.7)),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const opacity = interpolate(progress, [0, 0.2, 1], [0, 1, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        right: -28,
        bottom: -34,
        width: 126,
        height: 126,
        opacity,
        transform: `scale(${pop}) rotate(-2deg)`,
        filter: "drop-shadow(0 10px 12px rgba(0,0,0,0.55)) drop-shadow(0 0 6px rgba(255,70,54,0.45))",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 50,
          top: 5,
          width: 30,
          height: 118,
          borderRadius: 12,
          background: "linear-gradient(180deg, #ff5f54, #b71316)",
          transform: "rotate(45deg)",
          boxShadow: "inset 0 4px 8px rgba(255,255,255,0.35)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 50,
          top: 5,
          width: 30,
          height: 118,
          borderRadius: 12,
          background: "linear-gradient(180deg, #ff5f54, #b71316)",
          transform: "rotate(-45deg)",
          boxShadow: "inset 0 4px 8px rgba(255,255,255,0.35)",
        }}
      />
    </div>
  );
};

const Corner: React.FC<{ left?: boolean; top?: boolean }> = ({ left, top }) => (
  <div
    style={{
      position: "absolute",
      width: 86,
      height: 112,
      left: left ? 28 : undefined,
      right: left ? undefined : 28,
      top: top ? 24 : undefined,
      bottom: top ? undefined : 24,
      opacity: 0.45,
      transform: `${left ? "" : "scaleX(-1)"} ${top ? "" : "scaleY(-1)"}`,
    }}
  >
    <div
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        width: 70,
        height: 70,
        borderLeft: "2px solid rgba(239,237,199,0.68)",
        borderTop: "2px solid rgba(239,237,199,0.68)",
        borderTopLeftRadius: 18,
      }}
    />
    <div
      style={{
        position: "absolute",
        left: 10,
        top: 18,
        width: 48,
        height: 48,
        borderLeft: "2px solid rgba(239,237,199,0.34)",
        borderTop: "2px solid rgba(239,237,199,0.34)",
        borderTopLeftRadius: 44,
      }}
    />
  </div>
);

const ReasonCard: React.FC<{ reason: Reason; index: number }> = ({ reason, index }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({
    frame: frame - 42 - index * 7,
    fps,
    config: { damping: 18, stiffness: 94 },
  });
  const activeStart = reason.rank === 1 ? 104 : reason.rank === 2 ? 142 : 999;
  const active = clamp(
    interpolate(frame, [activeStart, activeStart + 24], [0, 1], {
      easing: Easing.out(Easing.cubic),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );
  const otherDim =
    frame >= 104 && reason.rank > 2
      ? interpolate(frame, [104, 130], [1, 0.36], {
          extrapolateRight: "clamp",
        })
      : 1;
  const isRejected = reason.rank <= 2;
  const scale = interpolate(active, [0, 1], [1, reason.rank === 1 ? 1.06 : 1.045], {
    extrapolateRight: "clamp",
  });
  const yLift = interpolate(active, [0, 1], [0, reason.rank === 1 ? -12 : -10], {
    extrapolateRight: "clamp",
  });
  const shadow = 0.12 + active * 0.42;
  const enterY = interpolate(enter, [0, 1], [50, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateRight: "clamp",
  });
  const rankColor =
    reason.tone === "yellow" && active > 0.2
      ? "rgba(80,75,41,0.72)"
      : reason.tone === "red"
        ? "rgba(235,235,205,0.78)"
        : "rgba(210,212,207,0.55)";
  const textColor =
    reason.tone === "yellow" && active > 0.2
      ? "#5e542b"
      : reason.tone === "red"
        ? "#ffb1aa"
        : "rgba(226,228,222,0.72)";

  return (
    <div
      style={{
        position: "absolute",
        left: reason.x,
        top: reason.y,
        width: reason.w,
        height: reason.h,
        opacity: enter * otherDim,
        transform: `translateY(${enterY + yLift}px) scale(${scale})`,
        transformOrigin: reason.rank === 2 || reason.rank === 4 ? "right center" : "left center",
        zIndex: reason.rank <= 2 ? 30 + reason.rank : 8 - index,
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: 14,
          border: `1.5px solid rgba(238,238,211,${0.22 + active * 0.42})`,
          background: colorFor(reason.tone, active),
          boxShadow: `0 ${12 + active * 16}px ${26 + active * 22}px rgba(0,0,0,${shadow}), inset 0 0 28px rgba(255,255,255,${active * 0.08})`,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(90deg, rgba(255,255,255,0.08), transparent 22%, transparent 76%, rgba(255,255,255,0.06))",
            opacity: 0.8,
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 48,
            top: 22,
            fontSize: 122,
            lineHeight: 1,
            fontWeight: 900,
            fontStyle: "italic",
            color: rankColor,
            textShadow: active ? "0 3px 14px rgba(255,255,255,0.2)" : "none",
          }}
        >
          {reason.rank}
        </div>
        <div
          style={{
            position: "absolute",
            left: 150,
            right: 28,
            top: reason.h > 160 ? 34 : 30,
            color: textColor,
            whiteSpace: "nowrap",
          }}
        >
          <div
            style={{
              fontSize: reason.rank === 2 ? 76 : 66,
              lineHeight: 1,
              fontWeight: 900,
              letterSpacing: 0,
            }}
          >
            {reason.cn}
          </div>
          <div
            style={{
              marginTop: 18,
              fontSize: 29,
              lineHeight: 1,
              fontWeight: 800,
              color:
                reason.tone === "yellow" && active > 0.2
                  ? "rgba(94,84,43,0.58)"
                  : "rgba(238,238,220,0.5)",
            }}
          >
            {reason.en}
          </div>
        </div>
      </div>
      {isRejected ? <CrossMark progress={active} /> : null}
    </div>
  );
};

const BackgroundPortrait = () => {
  const frame = useCurrentFrame();
  const breathe = Math.sin(frame / 28) * 4;

  return (
    <div
      style={{
        position: "absolute",
        left: 500,
        top: 180 + breathe,
        width: 850,
        height: 940,
        opacity: 0.45,
        filter: "blur(0.4px)",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 250,
          top: 86,
          width: 282,
          height: 360,
          borderRadius: "45% 46% 40% 40%",
          background:
            "radial-gradient(circle at 48% 38%, rgba(222,190,160,0.42), rgba(63,44,42,0.34) 42%, rgba(0,0,0,0.15) 70%)",
          boxShadow: "0 0 75px rgba(185,190,180,0.12)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 302,
          top: 34,
          width: 208,
          height: 118,
          borderRadius: "50% 50% 26% 26%",
          background:
            "linear-gradient(180deg, rgba(230,235,220,0.28), rgba(68,65,60,0.16))",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 156,
          top: 440,
          width: 520,
          height: 520,
          borderRadius: "42% 42% 0 0",
          background:
            "linear-gradient(125deg, rgba(24,40,76,0.48), rgba(10,12,17,0.62) 55%, rgba(0,0,0,0.78))",
          transform: "skewX(-5deg)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 362,
          top: 470,
          width: 110,
          height: 410,
          background: "linear-gradient(180deg, rgba(210,200,185,0.64), rgba(90,38,32,0.62))",
          clipPath: "polygon(12% 0, 88% 0, 66% 100%, 34% 100%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 670,
          top: 702,
          display: "flex",
          gap: 42,
        }}
      >
        {[0, 1, 2].map((dot) => (
          <div
            key={dot}
            style={{
              width: 38,
              height: 38,
              borderRadius: "50%",
              background: "rgba(230,225,180,0.72)",
              opacity: 0.75,
            }}
          />
        ))}
      </div>
    </div>
  );
};

export const MyComposition = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const boardIn = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 70 },
  });
  const headerIn = spring({
    frame: frame - 18,
    fps,
    config: { damping: 18, stiffness: 90 },
  });
  const lineIn = interpolate(frame, [24, 58], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(circle at 65% 16%, rgba(132,128,92,0.18), transparent 25%), linear-gradient(135deg, #1b2024 0%, #0e1114 55%, #1b1d1d 100%)",
        fontFamily:
          "'Arial', 'Microsoft YaHei', 'PingFang SC', 'Noto Sans CJK SC', sans-serif",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.13) 0 1.6px, transparent 1.8px)",
          backgroundSize: "18px 18px",
          opacity: 0.58,
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(circle at 50% 50%, transparent 0%, rgba(0,0,0,0.35) 70%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 32,
          top: 82,
          width: 1838,
          height: 940,
          borderRadius: 24,
          border: "4px solid rgba(235,235,180,0.9)",
          background: "rgba(0,0,0,0.64)",
          boxShadow: "0 28px 90px rgba(0,0,0,0.62), inset 0 0 70px rgba(255,255,210,0.05)",
          overflow: "hidden",
          transform: `perspective(1800px) rotateZ(-1.7deg) translateY(${interpolate(boardIn, [0, 1], [54, 0])}px)`,
          opacity: boardIn,
        }}
      >
        <BackgroundPortrait />
        <Corner left top />
        <Corner top />
        <Corner left />
        <Corner />
        <div
          style={{
            position: "absolute",
            left: 76,
            right: 76,
            top: 0,
            height: 282,
            display: "grid",
            placeItems: "center",
            transform: `translateY(${interpolate(headerIn, [0, 1], [-22, 0], {
              extrapolateRight: "clamp",
            })}px)`,
            opacity: headerIn,
          }}
        >
          <div style={{ textAlign: "center" }}>
            <div
              style={{
                color: "rgba(238,237,205,0.88)",
                fontSize: 72,
                fontWeight: 900,
                letterSpacing: 0,
                textShadow: "0 4px 18px rgba(0,0,0,0.55)",
              }}
            >
              为什么发起全球关税战？
            </div>
            <div
              style={{
                marginTop: 20,
                color: "rgba(255,255,255,0.86)",
                fontSize: 31,
                fontWeight: 900,
              }}
            >
              Why launch a global tariff war?
            </div>
          </div>
        </div>
        <div
          style={{
            position: "absolute",
            left: 78,
            top: 294,
            width: `${lineIn * 1660}px`,
            height: 2,
            background: "linear-gradient(90deg, rgba(239,237,198,0.18), rgba(239,237,198,0.72), rgba(239,237,198,0.18))",
          }}
        />
        {reasons.map((reason, index) => (
          <ReasonCard key={reason.rank} reason={reason} index={index} />
        ))}
      </div>
    </AbsoluteFill>
  );
};
