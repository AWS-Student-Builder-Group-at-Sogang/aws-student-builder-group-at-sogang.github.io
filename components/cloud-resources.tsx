const connections = [
  "M96 48H150L180 78V110L200 130H222",
  "M390 48H330L300 78V110L280 130H258",
  "M97 208H150L180 178V166L200 146H222",
  "M389 208H330L300 178V166L280 146H258",
];

export function CloudResources() {
  return (
    <svg
      className="cloud-resources"
      viewBox="0 0 480 270"
      role="img"
      aria-label="Cloud와 연결된 네 가지 자원: Compute(서버), Network(네트워크), Storage(스토리지), Database(데이터베이스)"
    >
      <defs>
        <pattern
          id="cloud-grid"
          width="16"
          height="16"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="8" cy="8" r="0.85" fill="currentColor" opacity=".22" />
        </pattern>
      </defs>
      <rect width="480" height="270" fill="url(#cloud-grid)" />
      <g fill="none" stroke="currentColor">
        {connections.map((d) => (
          <g key={d}>
            <path d={d} />
            <path
              className="data-packet"
              d={d}
              pathLength="100"
              strokeWidth="5"
            />
          </g>
        ))}
      </g>
      <g
        fill="var(--color-background)"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      >
        <g transform="translate(68 48)">
          <rect x="-21" y="-21" width="42" height="42" rx="2" />
          <rect x="-12" y="-12" width="24" height="24" />
          <path d="M-12 -28V-21M0 -28V-21M12 -28V-21M-12 21V28M0 21V28M12 21V28M-28 -12H-21M-28 0H-21M-28 12H-21M21 -12H28M21 0H28M21 12H28" />
        </g>
        <g transform="translate(412 48)">
          <path d="M0 -12V0M-22 14V0H22V14M0 0V14" />
          <rect x="-8" y="-26" width="16" height="14" rx="1" />
          {[-22, 0, 22].map((x) => (
            <rect key={x} x={x - 7} y="14" width="14" height="12" rx="1" />
          ))}
        </g>
        <g transform="translate(68 208)">
          <path d="M0 -27L29 -13L0 1L-29 -13Z M-29 0L-22 -4L0 7L22 -4L29 0L0 14Z M-29 13L-22 9L0 20L22 9L29 13L0 27Z" />
        </g>
        <g transform="translate(412 208)">
          <path d="M-23 -18V18A23 8 0 0 0 23 18V-18Z" />
          <ellipse cy="-18" rx="23" ry="8" />
          <path d="M-23 -6A23 8 0 0 0 23 -6M-23 6A23 8 0 0 0 23 6" />
        </g>
      </g>
      <path
        fill="currentColor"
        d="M194 170H286V163H298V151H305V125H298V115H286V108H276V96H267V88H255V81H226V88H214V96H205V110H194V117H182V128H175V151H182V163H194Z"
      />
      <g
        textAnchor="middle"
        fill="var(--color-text)"
        className="resource-labels"
      >
        <text x="68" y="100">
          Compute
        </text>
        <text x="412" y="100">
          Network
        </text>
        <text x="68" y="258">
          Storage
        </text>
        <text x="412" y="258">
          Database
        </text>
        <text x="240" y="142" fontSize="24" fill="var(--color-surface)">
          Cloud
        </text>
      </g>
    </svg>
  );
}
