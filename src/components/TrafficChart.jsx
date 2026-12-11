
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from "recharts";

const trafficData = [
  { time: "09:00", incoming: 420, outgoing: 310 },
  { time: "10:00", incoming: 580, outgoing: 390 },
  { time: "11:00", incoming: 490, outgoing: 350 },
  { time: "12:00", incoming: 720, outgoing: 460 },
  { time: "13:00", incoming: 650, outgoing: 420 },
  { time: "14:00", incoming: 850, outgoing: 570 },
  { time: "15:00", incoming: 690, outgoing: 490 },
  { time: "16:00", incoming: 940, outgoing: 620 }
];

function TrafficChart() {
  return (
    <div className="chart-card">

      <div className="chart-header">
        <div>
          <h3>Network Traffic Analysis</h3>
          <p>Incoming vs outgoing traffic</p>
        </div>

        <span className="chart-period">Today</span>
      </div>

      <div className="chart-container">
        <ResponsiveContainer width="100%" height={280}>
          <AreaChart data={trafficData}>

            <defs>
              <linearGradient id="incomingGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#2563EB" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
              </linearGradient>

              <linearGradient id="outgoingGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#14B8A6" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#14B8A6" stopOpacity={0} />
              </linearGradient>
            </defs>

            <CartesianGrid strokeDasharray="3 3" stroke="#E9EDF4" />

            <XAxis
              dataKey="time"
              tick={{ fill: "#8490A5", fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />

            <YAxis
              tick={{ fill: "#8490A5", fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />

            <Tooltip />

            <Legend />

            <Area
              type="monotone"
              dataKey="incoming"
              name="Incoming"
              stroke="#2563EB"
              fill="url(#incomingGradient)"
              strokeWidth={2.5}
            />

            <Area
              type="monotone"
              dataKey="outgoing"
              name="Outgoing"
              stroke="#14B8A6"
              fill="url(#outgoingGradient)"
              strokeWidth={2.5}
            />

          </AreaChart>
        </ResponsiveContainer>
      </div>

    </div>
  );
}

export default TrafficChart;
