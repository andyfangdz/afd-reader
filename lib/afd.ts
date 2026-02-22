export interface AFDProduct {
  text: string;
  issuanceTime: string;
  issuingOffice: string;
}

export interface AFDSection {
  title: string;
  body: string;
}

export async function fetchAFD(wfo: string): Promise<AFDProduct> {
  const listRes = await fetch(
    `https://api.weather.gov/products/types/AFD/locations/${wfo}`,
    { headers: { "User-Agent": "afd-reader/1.0" } }
  );
  if (!listRes.ok) throw new Error(`HTTP ${listRes.status}`);
  const listData = await listRes.json();
  const products = listData["@graph"] || [];
  if (!products.length) throw new Error("No AFD products found for this office");

  const productRes = await fetch(products[0]["@id"], {
    headers: { "User-Agent": "afd-reader/1.0" },
  });
  if (!productRes.ok) throw new Error(`HTTP ${productRes.status}`);
  const product = await productRes.json();

  return {
    text: product.productText || "",
    issuanceTime: product.issuanceTime || "",
    issuingOffice: product.issuingOffice || wfo,
  };
}

export function parseAFDSections(text: string): AFDSection[] {
  const sections: AFDSection[] = [];
  const regex = /^\.([A-Z][A-Z\s\/\.\-]+?)\.{3}\s*$/gm;
  let match;
  const starts: { title: string; index: number; endOfHeader: number }[] = [];

  while ((match = regex.exec(text)) !== null) {
    starts.push({
      title: match[1].trim(),
      index: match.index,
      endOfHeader: match.index + match[0].length,
    });
  }

  for (let i = 0; i < starts.length; i++) {
    const bodyStart = starts[i].endOfHeader;
    const bodyEnd = i + 1 < starts.length ? starts[i + 1].index : text.length;
    let body = text.slice(bodyStart, bodyEnd).trim();
    body = body.replace(/\$\$\s*$/, "").trim();
    if (body) {
      sections.push({ title: starts[i].title, body });
    }
  }

  return sections;
}

export function extractForecaster(text: string): string | null {
  const match =
    text.match(/\n\.\.\.\s*(\w[\w\s\/]*?)\s*$/m) ||
    text.match(/\$\$\s*\n\s*(\w+)/);
  return match ? match[1].trim() : null;
}
