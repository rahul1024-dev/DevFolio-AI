function BrandLogo({
  size = 44,
  className = "",
}) {
  return (
    <img
      src="/logo.svg"
      alt="DevFolio-AI"
      width={size}
      height={size}
      className={className}
      draggable={false}
      style={{
        display: "block",
        objectFit: "contain",
        flexShrink: 0,
      }}
    />
  );
}

export default BrandLogo;