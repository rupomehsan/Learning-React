import React from "react";

interface StatsProps {
    TotalCount: number;
}

const Stats: React.FC<StatsProps> = ({ TotalCount }) => (
    <div>
        <h2>Total Count: {TotalCount}</h2>
        <p>This is a demo of counter statistics using Redux Toolkit.</p>
    </div>
);

export default Stats;
