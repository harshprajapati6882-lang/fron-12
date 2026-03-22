import { useMemo, useState } from "react";
import type { ApiPanel, ApiService, Bundle } from "../types/order";
import { DEFAULT_SERVICE_RATES_INR } from "../utils/cost";

interface BundleManagerProps {
  apis: ApiPanel[];
  bundles: Bundle[];
  onAddBundle: (bundle: {
    name: string;
    viewsApiId: string;
    likesApiId: string;
    sharesApiId: string;
    savesApiId: string;
    views: string;
    likes: string;
    shares: string;
    saves: string;
    rates: {
      views: number;
      likes: number;
      shares: number;
      saves: number;
    };
  }) => void;
}

function filterServices(services: ApiService[], keywords: string[]) {
  return services.filter((service) => {
    const name = service.name.toLowerCase();
    return keywords.some((keyword) => name.includes(keyword));
  });
}

function getApiServices(apis: ApiPanel[], apiId: string) {
  return apis.find((api) => api.id === apiId)?.services ?? [];
}

export function BundleManager({ apis, bundles, onAddBundle }: BundleManagerProps) {
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [viewsApiId, setViewsApiId] = useState("");
  const [likesApiId, setLikesApiId] = useState("");
  const [sharesApiId, setSharesApiId] = useState("");
  const [savesApiId, setSavesApiId] = useState("");
  const [views, setViews] = useState("");
  const [likes, setLikes] = useState("");
  const [shares, setShares] = useState("");
  const [saves, setSaves] = useState("");
  const [viewsRate, setViewsRate] = useState<number>(DEFAULT_SERVICE_RATES_INR.views);
  const [likesRate, setLikesRate] = useState<number>(DEFAULT_SERVICE_RATES_INR.likes);
  const [sharesRate, setSharesRate] = useState<number>(DEFAULT_SERVICE_RATES_INR.shares);
  const [savesRate, setSavesRate] = useState<number>(DEFAULT_SERVICE_RATES_INR.saves);

  const viewOptions = useMemo(
    () => filterServices(getApiServices(apis, viewsApiId), ["view", "views"]),
    [apis, viewsApiId]
  );
  const likeOptions = useMemo(
    () => filterServices(getApiServices(apis, likesApiId), ["like", "likes"]),
    [apis, likesApiId]
  );
  const shareOptions = useMemo(
    () => filterServices(getApiServices(apis, sharesApiId), ["share", "shares"]),
    [apis, sharesApiId]
  );
  const saveOptions = useMemo(
    () => filterServices(getApiServices(apis, savesApiId), ["save", "saves"]),
    [apis, savesApiId]
  );

  return (
    <section className="space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold tracking-tight text-white">Bundles</h2>
        <button
          type="button"
          onClick={() => setShowForm((prev) => !prev)}
          className="rounded-lg border border-cyan-400/60 bg-cyan-500/10 px-3 py-2 text-sm text-cyan-200"
        >
          ➕ Create Bundle
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={(event) => {
            event.preventDefault();
            if (!name.trim()) return;
            if (!viewsApiId || !likesApiId || !sharesApiId || !savesApiId) return;
            if (!views.trim() || !likes.trim() || !shares.trim() || !saves.trim()) return;
            onAddBundle({
              name: name.trim(),
              viewsApiId,
              likesApiId,
              sharesApiId,
              savesApiId,
              views: views.trim(),
              likes: likes.trim(),
              shares: shares.trim(),
              saves: saves.trim(),
              rates: {
                views: Math.max(0, Number(viewsRate) || 0),
                likes: Math.max(0, Number(likesRate) || 0),
                shares: Math.max(0, Number(sharesRate) || 0),
                saves: Math.max(0, Number(savesRate) || 0),
              },
            });
            setName("");
            setViewsApiId("");
            setLikesApiId("");
            setSharesApiId("");
            setSavesApiId("");
            setViews("");
            setLikes("");
            setShares("");
            setSaves("");
            setViewsRate(DEFAULT_SERVICE_RATES_INR.views);
            setLikesRate(DEFAULT_SERVICE_RATES_INR.likes);
            setSharesRate(DEFAULT_SERVICE_RATES_INR.shares);
            setSavesRate(DEFAULT_SERVICE_RATES_INR.saves);
            setShowForm(false);
          }}
          className="grid gap-3 rounded-2xl border border-slate-800 bg-slate-900/30 p-5 md:grid-cols-2"
        >
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Bundle Name"
            className="rounded-xl border border-slate-700 bg-[#0d1424] px-3 py-2.5 text-sm text-slate-100 md:col-span-2"
          />

          <p className="text-xs uppercase tracking-wide text-slate-500 md:col-span-2">Bundle Creator - Multi-panel routing</p>

          <select
            value={viewsApiId}
            onChange={(event) => {
              setViewsApiId(event.target.value);
              setViews("");
            }}
            className="rounded-xl border border-slate-700 bg-[#0d1424] px-3 py-2.5 text-sm text-slate-100"
          >
            <option value="">Views Panel</option>
            {apis.map((api) => (
              <option key={`views-api-${api.id}`} value={api.id}>
                {api.name}
              </option>
            ))}
          </select>
          <select
            value={views}
            onChange={(event) => setViews(event.target.value)}
            className="rounded-xl border border-slate-700 bg-[#0d1424] px-3 py-2.5 text-sm text-slate-100"
          >
            <option value="">Views Service</option>
            {viewOptions.map((service) => (
              <option key={`views-service-${service.id}`} value={service.id}>
                {service.name} ({service.id})
              </option>
            ))}
          </select>

          <select
            value={likesApiId}
            onChange={(event) => {
              setLikesApiId(event.target.value);
              setLikes("");
            }}
            className="rounded-xl border border-slate-700 bg-[#0d1424] px-3 py-2.5 text-sm text-slate-100"
          >
            <option value="">Likes Panel</option>
            {apis.map((api) => (
              <option key={`likes-api-${api.id}`} value={api.id}>
                {api.name}
              </option>
            ))}
          </select>
          <select
            value={likes}
            onChange={(event) => setLikes(event.target.value)}
            className="rounded-xl border border-slate-700 bg-[#0d1424] px-3 py-2.5 text-sm text-slate-100"
          >
            <option value="">Likes Service</option>
            {likeOptions.map((service) => (
              <option key={`likes-service-${service.id}`} value={service.id}>
                {service.name} ({service.id})
              </option>
            ))}
          </select>

          <select
            value={sharesApiId}
            onChange={(event) => {
              setSharesApiId(event.target.value);
              setShares("");
            }}
            className="rounded-xl border border-slate-700 bg-[#0d1424] px-3 py-2.5 text-sm text-slate-100"
          >
            <option value="">Shares Panel</option>
            {apis.map((api) => (
              <option key={`shares-api-${api.id}`} value={api.id}>
                {api.name}
              </option>
            ))}
          </select>
          <select
            value={shares}
            onChange={(event) => setShares(event.target.value)}
            className="rounded-xl border border-slate-700 bg-[#0d1424] px-3 py-2.5 text-sm text-slate-100"
          >
            <option value="">Shares Service</option>
            {shareOptions.map((service) => (
              <option key={`shares-service-${service.id}`} value={service.id}>
                {service.name} ({service.id})
              </option>
            ))}
          </select>

          <select
            value={savesApiId}
            onChange={(event) => {
              setSavesApiId(event.target.value);
              setSaves("");
            }}
            className="rounded-xl border border-slate-700 bg-[#0d1424] px-3 py-2.5 text-sm text-slate-100"
          >
            <option value="">Saves Panel</option>
            {apis.map((api) => (
              <option key={`saves-api-${api.id}`} value={api.id}>
                {api.name}
              </option>
            ))}
          </select>
          <select
            value={saves}
            onChange={(event) => setSaves(event.target.value)}
            className="rounded-xl border border-slate-700 bg-[#0d1424] px-3 py-2.5 text-sm text-slate-100"
          >
            <option value="">Saves Service</option>
            {saveOptions.map((service) => (
              <option key={`saves-service-${service.id}`} value={service.id}>
                {service.name} ({service.id})
              </option>
            ))}
          </select>

          <p className="text-xs uppercase tracking-wide text-slate-500 md:col-span-2">Rates per 1000 (INR)</p>
          <label className="space-y-1">
            <span className="text-xs text-slate-500">Views Rate (₹)</span>
            <input
              type="number"
              min={0}
              value={viewsRate}
              onChange={(event) => setViewsRate(Number(event.target.value))}
              className="w-full rounded-xl border border-slate-700 bg-[#0d1424] px-3 py-2.5 text-sm text-slate-100"
            />
          </label>
          <label className="space-y-1">
            <span className="text-xs text-slate-500">Likes Rate (₹)</span>
            <input
              type="number"
              min={0}
              value={likesRate}
              onChange={(event) => setLikesRate(Number(event.target.value))}
              className="w-full rounded-xl border border-slate-700 bg-[#0d1424] px-3 py-2.5 text-sm text-slate-100"
            />
          </label>
          <label className="space-y-1">
            <span className="text-xs text-slate-500">Shares Rate (₹)</span>
            <input
              type="number"
              min={0}
              value={sharesRate}
              onChange={(event) => setSharesRate(Number(event.target.value))}
              className="w-full rounded-xl border border-slate-700 bg-[#0d1424] px-3 py-2.5 text-sm text-slate-100"
            />
          </label>
          <label className="space-y-1">
            <span className="text-xs text-slate-500">Saves Rate (₹)</span>
            <input
              type="number"
              min={0}
              value={savesRate}
              onChange={(event) => setSavesRate(Number(event.target.value))}
              className="w-full rounded-xl border border-slate-700 bg-[#0d1424] px-3 py-2.5 text-sm text-slate-100"
            />
          </label>

          <button
            type="submit"
            className="md:col-span-2 rounded-lg border border-emerald-500/60 bg-emerald-500/10 px-3 py-2 text-sm text-emerald-200"
          >
            Save Bundle
          </button>
        </form>
      )}

      <div className="space-y-3">
        {bundles.length === 0 && <p className="text-sm text-slate-500">No bundles created yet.</p>}
        {bundles.map((bundle) => (
          <article key={bundle.id} className="rounded-2xl border border-slate-800 bg-slate-900/30 p-4">
            <h3 className="text-base font-semibold text-white">{bundle.name}</h3>
            <p className="mt-2 text-sm text-slate-400">
              Views: <span className="text-slate-200">{apis.find((api) => api.id === (bundle.servicePanels?.views || bundle.apiId))?.name ?? "Unknown"}</span> / Service <span className="text-slate-200">{bundle.serviceIds.views}</span>
            </p>
            <p className="text-sm text-slate-400">
              Likes: <span className="text-slate-200">{apis.find((api) => api.id === (bundle.servicePanels?.likes || bundle.apiId))?.name ?? "Unknown"}</span> / Service <span className="text-slate-200">{bundle.serviceIds.likes}</span>
            </p>
            <p className="text-sm text-slate-400">
              Shares: <span className="text-slate-200">{apis.find((api) => api.id === (bundle.servicePanels?.shares || bundle.apiId))?.name ?? "Unknown"}</span> / Service <span className="text-slate-200">{bundle.serviceIds.shares}</span>
            </p>
            <p className="text-sm text-slate-400">
              Saves: <span className="text-slate-200">{apis.find((api) => api.id === (bundle.servicePanels?.saves || bundle.apiId))?.name ?? "Unknown"}</span> / Service <span className="text-slate-200">{bundle.serviceIds.saves}</span>
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}