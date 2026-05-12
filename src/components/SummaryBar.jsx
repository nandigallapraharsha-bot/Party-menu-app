function SummaryBar({ total }) {
  return (
    <div className="bottom-wrapper">
      <div className="summary-top">
        <h3>Total Dish Selected {total}</h3>

        <span>›</span>
      </div>

      <button className="continue-btn">
        Continue
      </button>
    </div>
  );
}

export default SummaryBar;