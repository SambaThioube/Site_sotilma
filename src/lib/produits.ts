// ============================================================
// FICHIER : src/lib/produits.ts
// RÔLE    : Communique avec le backend Sotilma (catalogue produits).
//
// ⚠️ SERVEUR UNIQUEMENT — ce fichier utilise SOTILMA_API_KEY,
// une clé secrète. Il ne doit être importé que par des route
// handlers (src/app/api/**/route.ts), jamais par un composant
// "use client". Les pages client passent par nos routes internes
// /api/produits (voir src/lib/shop.ts).
//
// Doc backend : https://boutique-api.sotilma.sn/apidocs/
// ============================================================

import type { Produit, ProduitBoutique } from "@/types";

// API de la boutique sur le VPS. Render est abandonné : une ancienne valeur de
// SOTILMA_API_URL qui y pointe encore (projet Vercel) est ignorée.
const API_BOUTIQUE = "https://boutique-api.sotilma.sn";

export function apiBoutiqueUrl(valeur: string | undefined): string {
  const url = (valeur || "").trim().replace(/\/+$/, "");
  if (!url || /\.onrender\.com$/i.test(new URL(url, API_BOUTIQUE).hostname)) return API_BOUTIQUE;
  return url;
}

const SOTILMA_API_URL = apiBoutiqueUrl(process.env.SOTILMA_API_URL);
const SOTILMA_API_KEY = process.env.SOTILMA_API_KEY;

// Le VPS ne se met pas en veille (contrairement à Render) : on n'attend pas
// plus de 20 s avant d'abandonner, pour ne pas bloquer la page.
const BACKEND_TIMEOUT_MS = 20_000;

function authHeaders(): HeadersInit {
  return SOTILMA_API_KEY ? { "X-API-Key": SOTILMA_API_KEY } : {};
}

export async function fetchProduitsFromBackend(params: {
  q?: string;
  categorie?: string;
} = {}): Promise<Produit[]> {
  const search = new URLSearchParams();
  if (params.q) search.set("q", params.q);
  if (params.categorie) search.set("categorie", params.categorie);
  const qs = search.toString();

  const res = await fetch(`${SOTILMA_API_URL}/produit/${qs ? `?${qs}` : ""}`, {
    headers: authHeaders(),
    next: { revalidate: 60 },
    signal: AbortSignal.timeout(BACKEND_TIMEOUT_MS),
  });
  if (!res.ok) throw new Error(`Erreur backend produits (${res.status})`);
  return res.json();
}

export async function fetchProduitFromBackend(idOuSlug: string): Promise<Produit | null> {
  const res = await fetch(`${SOTILMA_API_URL}/produit/${encodeURIComponent(idOuSlug)}`, {
    headers: authHeaders(),
    next: { revalidate: 60 },
    signal: AbortSignal.timeout(BACKEND_TIMEOUT_MS),
  });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`Erreur backend produit (${res.status})`);
  return res.json();
}

// Adapte la forme brute du backend vers la forme utilisée par l'UI boutique
export function mapProduit(p: Produit): ProduitBoutique {
  const photos = (p.photos ?? [])
    .map((photo) => photo.url)
    .filter((url): url is string => !!url);

  return {
    id: p.slug,
    name: p.title,
    description: p.card_explanation || p.row_description,
    longDescription: p.description_complete,
    category: p.categorie,
    image: photos[0] ?? "",
    images: photos,
    price: p.prix_base,
    priceLabel: p.prix_str,
    features: p.features ?? [],
  };
}