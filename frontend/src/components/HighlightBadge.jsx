// tone: mint | sky | lavender | pink | yellow
const HighlightBadge = ({ tone = "mint", children }) => {
  const style = {
    "--hl-color": `var(--${tone})`,
    "--hl-accent": `var(--${tone}-accent)`,
  };
  return (
    <span className="hl-badge" style={style}>
      {children}
    </span>
  );
};

export default HighlightBadge;
