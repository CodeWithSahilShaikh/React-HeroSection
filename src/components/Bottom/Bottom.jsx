import React from "react";
import "./Bottom.css";

const Bottom = () => {
  return (
    <section className="bottom">
      <div className="bottom-content">
        <div className="bottom-headline">
          <div className="bottom-text">
            <h2 className="bottom-title">
              Make up to <span>$350</span> a week.
            </h2>
            <p className="bottom-caption">
              *Figure based on average earnings. Learn more
            </p>
          </div>

          <div className="bottom-progress">
            <div className="bottom-line bottom-line-left" />
            <span className="bottom-progress-text">
              <span className="bottom-progress-value">10</span>
              <span className="bottom-progress-subtitle">Hours per week</span>
            </span>
            <div className="bottom-line bottom-line-right" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Bottom;