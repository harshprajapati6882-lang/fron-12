import type { ApiPanel, Bundle, PatternPlan } from "../types/order";

export const DEFAULT_SERVICE_RATES_INR = {
  views: 20,
  likes: 10,
  shares: 10,
  saves: 10,
} as const;

function toRateNumber(value: string | number | null | undefined) {
  const parsed = Number.parseFloat(String(value ?? ""));
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : null;
}

function findServiceRate(bundle: Bundle | null | undefined, apis: ApiPanel[], serviceType: keyof typeof DEFAULT_SERVICE_RATES_INR) {
  if (!bundle) return null;
  const panelId = bundle.servicePanels?.[serviceType] || bundle.apiId;
  const serviceId = bundle.serviceIds[serviceType];
  const service = apis.find((api) => api.id === panelId)?.services.find((item) => item.id === serviceId);
  return toRateNumber(service?.rate);
}

export function getBundleRates(bundle?: Bundle | null, apis: ApiPanel[] = []) {
  return {
    views:
      findServiceRate(bundle, apis, "views") ?? bundle?.serviceRates?.views ?? DEFAULT_SERVICE_RATES_INR.views,
    likes:
      findServiceRate(bundle, apis, "likes") ?? bundle?.serviceRates?.likes ?? DEFAULT_SERVICE_RATES_INR.likes,
    shares:
      findServiceRate(bundle, apis, "shares") ?? bundle?.serviceRates?.shares ?? DEFAULT_SERVICE_RATES_INR.shares,
    saves:
      findServiceRate(bundle, apis, "saves") ?? bundle?.serviceRates?.saves ?? DEFAULT_SERVICE_RATES_INR.saves,
  };
}

export function calculatePlanCost(plan: PatternPlan, bundle?: Bundle | null, apis: ApiPanel[] = []) {
  const rates = getBundleRates(bundle, apis);
  const totals = plan.runs.reduce(
    (acc, run) => {
      acc.views += run.views;
      acc.likes += run.likes;
      acc.shares += run.shares;
      acc.saves += run.saves;
      return acc;
    },
    { views: 0, likes: 0, shares: 0, saves: 0 }
  );

  const views = (totals.views / 1000) * rates.views;
  const likes = (totals.likes / 1000) * rates.likes;
  const shares = (totals.shares / 1000) * rates.shares;
  const saves = (totals.saves / 1000) * rates.saves;
  const total = views + likes + shares + saves;

  return {
    views,
    likes,
    shares,
    saves,
    total,
  };
}

export function formatInr(value: number) {
  return `₹${value.toFixed(2)}`;
}