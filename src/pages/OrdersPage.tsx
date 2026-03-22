import { useMemo, useState } from "react";
import type { CreatedOrder } from "../types/order";
import { OrderCard } from "../components/OrderCard";
import { formatInr } from "../utils/cost";

interface OrdersPageProps {
  orders: CreatedOrder[];
  notice: string;
  controllingOrderId: string | null;
  onControlOrder: (order: CreatedOrder, action: "pause" | "resume" | "cancel") => void;
  onDismissNotice: () => void;
}

export function OrdersPage({ orders, notice, controllingOrderId, onControlOrder, onDismissNotice }: OrdersPageProps) {
  const [query, setQuery] = useState("");
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const filteredOrders = useMemo(() => {
    const value = query.trim().toLowerCase();
    if (!value) return orders;
    return orders.filter(
      (order) => order.name.toLowerCase().includes(value) || order.link.toLowerCase().includes(value)
    );
  }, [orders, query]);

  function shortenLink(link: string) {
    if (link.length <= 42) return link;
    return `${link.slice(0, 28)}...${link.slice(-10)}`;
  }

  return (
    <div className="mx-auto max-w-7xl space-y-5 px-6 py-7">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight text-white">Orders</h2>
        <p className="mt-1 text-sm text-slate-400">Track immediately executed orders and inspect run schedules.</p>
      </div>
      <div className="rounded-xl border border-slate-800 bg-slate-900/30 p-3">
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search by order name or link"
          className="w-full rounded-lg border border-slate-700 bg-[#0d1424] px-3 py-2 text-sm text-slate-100 outline-none ring-cyan-400/40 transition focus:ring-2"
        />
      </div>
      {notice && (
        <div className="flex items-center justify-between rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200">
          <p>{notice}</p>
          <button type="button" onClick={onDismissNotice} className="text-emerald-100/80 hover:text-emerald-50">
            Dismiss
          </button>
        </div>
      )}
      <div className="overflow-auto rounded-2xl border border-slate-800 bg-slate-900/30">
        <table className="w-full min-w-[860px] text-left text-xs text-slate-300">
          <thead className="bg-[#0f1627] text-slate-400">
            <tr>
              <th className="px-3 py-2">Order Name</th>
              <th className="px-3 py-2">Link</th>
              <th className="px-3 py-2">Status</th>
              <th className="px-3 py-2">Progress</th>
              <th className="px-3 py-2">Runs</th>
              <th className="px-3 py-2">Total Cost</th>
              <th className="px-3 py-2">Last Update</th>
            </tr>
          </thead>
          <tbody>
            {filteredOrders.map((order) => {
              const totalRuns = Math.max(order.runs.length, 1);
              const completedRuns = Math.min(order.completedRuns, totalRuns);
              const progress = Math.round((completedRuns / totalRuns) * 100);
              return (
                <tr
                  key={`logs-${order.id}`}
                  onClick={() => setSelectedOrderId(order.id)}
                  className={`cursor-pointer border-t border-slate-800/80 transition hover:bg-slate-800/40 ${selectedOrderId === order.id ? "bg-slate-800/50" : ""}`}
                >
                  <td className="px-3 py-2">{order.name || `Order #${order.id}`}</td>
                  <td className="px-3 py-2 text-slate-400">{shortenLink(order.link)}</td>
                  <td className="px-3 py-2 uppercase text-slate-200">{order.status}</td>
                  <td className="px-3 py-2">{progress}%</td>
                  <td className="px-3 py-2">{completedRuns}/{totalRuns}</td>
                  <td className="px-3 py-2">{formatInr(order.costInr?.total ?? 0)}</td>
                  <td className="px-3 py-2 text-slate-400">{new Date(order.lastUpdatedAt || order.createdAt).toLocaleString()}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {filteredOrders.length === 0 && <p className="text-sm text-slate-500">No orders found.</p>}
      {filteredOrders
        .filter((order) => !selectedOrderId || order.id === selectedOrderId)
        .map((order) => (
        <OrderCard
          key={order.id}
          order={order}
          controlBusy={controllingOrderId === order.id}
          onControl={onControlOrder}
        />
        ))}
    </div>
  );
}
