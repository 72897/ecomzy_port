import React from "react";

const Rating = ({ rating }) =>
  rating ? (
    <p className="text-sm text-gray-600">
      <span aria-hidden="true" className="text-amber-600">{"\u2605"}</span> {rating.rate} out of 5 ({rating.count})
    </p>
  ) : null;

export default Rating;
