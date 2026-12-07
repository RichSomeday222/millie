import { brandAssets } from "../assets";
import { art, type Category } from "../data";
export function Logo() {
  return (
    <span className="wordmark">
      {brandAssets.logo ? (
        <img src={brandAssets.logo} alt="Millie" />
      ) : (
        <>
          millie<span>✳</span>
        </>
      )}
    </span>
  );
}
export function Botanical({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`botanical ${className}`}
      viewBox="0 0 180 330"
      fill="none"
      aria-hidden="true"
    >
      <g stroke="currentColor" strokeWidth="1">
        <path d="M86 327 Q101 210 65 89 Q52 45 75 5 M94 284 Q133 229 155 186 M85 230 Q44 204 21 164 M80 182 Q115 145 130 102 M71 137 Q39 101 15 84" />
        {[
          [86, 281, -44],
          [95, 262, 34],
          [82, 238, -55],
          [81, 213, 33],
          [77, 180, -51],
          [73, 155, 33],
          [67, 123, -52],
          [64, 95, 25],
          [62, 70, -26],
          [67, 43, 22],
        ].map(([x, y, r], i) => (
          <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
            <path d="M0 0 Q-32 -18 0 -54 Q22 -26 0 0Z" />
            <path d="M0 0 L0 -48 M0 -14 L-9 -26 M0 -26 L8 -37" />
          </g>
        ))}
      </g>
    </svg>
  );
}
export function Package({
  category = "Moth",
  className = "",
}: {
  category?: Category;
  className?: string;
}) {
  const moth = category === "Moth";
  if (brandAssets.packaging[category])
    return (
      <div className={`package package-export ${className}`}>
        <img
          src={brandAssets.packaging[category]!}
          alt={`${category} Collection original packaging`}
        />
      </div>
    );
  return (
    <div
      className={`package ${moth ? "moth-package" : "beetle-package"} ${className}`}
      aria-label={`${category} Collection packaging mockup`}
      role="img"
    >
      <div className="package-top">
        <span>little wonders inside</span>
      </div>
      <div className="package-side">
        <span>STAY CURIOUS.</span>
      </div>
      <div className="package-front">
        <span className="box-series">
          NATURE, IN MINIATURE · SERIES {moth ? "01" : "02"}
        </span>
        <span className="box-logo">
          millie<span>✳</span>
        </span>
        <span className="box-sub">little wonders. big discoveries.</span>
        <img src={art(moth ? "luna" : "hercules")} alt="" />
        <span className="box-collection">
          the {category.toLowerCase()} collection
        </span>
        <div className="box-bottom">
          <span>CERAMIC BLIND BOX</span>
          <span>{moth ? "6" : "5"} TO DISCOVER</span>
        </div>
      </div>
    </div>
  );
}
