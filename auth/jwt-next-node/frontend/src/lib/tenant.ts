// const tenants = [
//   {
//     id: "tenant_1",
//     name: "Sami",
//     slug: "sami-store",
//     subdomain: "sami",
//     custom_domain: "auth-test-eosin.vercel.app",
//   },
//   {
//     id: "tenant_2",
//     name: "Maruf",
//     slug: "maruf-store",
//     subdomain: "maruf",
//     custom_domain: "auth-test-eosin.vercel.app",
//   },
//   {
//     id: "tenant_3",
//     name: "Bappy",
//     slug: "bappy-store",
//     subdomain: "bappy",
//     custom_domain: "auth-test-eosin.vercel.app",
//   },
//   {
//     id: "tenant_4",
//     name: "Arif",
//     slug: "arif-store",
//     subdomain: "arif",
//     custom_domain: "auth-test-eosin.vercel.app",
//   },
//   {
//     id: "tenant_5",
//     name: "Sami (Custom Domain)",
//     slug: "sami-store-custom-domain",
//     subdomain: "",
//     custom_domain: "chor.com",
//   },
//   {
//     id: "tenant_6",
//     name: "Sami (Custom Domain)(Expected)",
//     slug: "sami-store-custom-domain",
//     subdomain: "",
//     custom_domain: "auth-test-eosin.vercel.app",
//   },
// ];

const tenants = [
  {
    id: "tenant_1",
    name: "Sami",
    slug: "sami-store",
    subdomain: "sami",
    custom_domain: "goru.com",
  },
  {
    id: "tenant_2",
    name: "Maruf",
    slug: "maruf-store",
    subdomain: "maruf",
    custom_domain: "goru.com",
  },
  {
    id: "tenant_3",
    name: "Bappy",
    slug: "bappy-store",
    subdomain: "bappy",
    custom_domain: "goru.com",
  },
  {
    id: "tenant_4",
    name: "Arif",
    slug: "arif-store",
    subdomain: "arif",
    custom_domain: "goru.com",
  },
  {
    id: "tenant_5",
    name: "Sami (Custom Domain)",
    slug: "sami-store-custom-domain",
    subdomain: "",
    custom_domain: "chor.com",
  },
  {
    id: "tenant_6",
    name: "Sami (Custom Domain)(Expected)",
    slug: "sami-store-custom-domain",
    subdomain: "",
    custom_domain: "goru.com",
  },
  {
    id: "tenant_7",
    name: "Sami (Localhost)(Expected)",
    slug: "sami-store-custom-domain",
    subdomain: "",
    custom_domain: "localhost",
  },
];

function extractSubdomain(host: string): string | null {
  const parts = host.split(".");
  if (
    parts.length === 2 &&
    (parts[1] === "localhost" || parts[1].includes(":"))
  ) {
    console.log("DEBUG: Subdomain FOUND (localhost/IP rule):", parts[0]);
    return parts[0];
  }
  if (parts.length > 2) {
    console.log("DEBUG: Subdomain FOUND (Standard rule):", parts[0]);
    return parts[0];
  }

  return null;
}

export async function getTenantByHost(host: string) {
  const cleanHost = host.split(":")[0];

  let tenant = tenants.find(
    (t) => t.custom_domain === cleanHost && t.subdomain === ""
  );
  if (tenant) return tenant;

  const subdomain = extractSubdomain(cleanHost);

  if (subdomain) {
    tenant = tenants.find((t) => t.subdomain === subdomain);
    if (
      tenant &&
      tenant.custom_domain &&
      cleanHost.endsWith(tenant.custom_domain)
    ) {
      return tenant;
    }
  }

  if (cleanHost === "localhost" || cleanHost === "auth-test-eosin.vercel.app") {
    return tenants.find(
      (t) => t.subdomain === "" && t.custom_domain === cleanHost
    );
  }

  return null;
}
