const HOST = "wreckitproject.my.id";
const SITE_URL = `https://${HOST}`;
const KEY = "244498effc6545119d3edc88b7a4ddd4";
const KEY_LOCATION = `${SITE_URL}/${KEY}.txt`;
const SITEMAP_URL = `${SITE_URL}/sitemap.xml`;
const ENDPOINT = "https://api.indexnow.org/indexnow";

async function getSitemapUrls() {
  const res = await fetch(SITEMAP_URL);
  if (!res.ok) {
    throw new Error(`Failed to fetch sitemap (${res.status} ${res.statusText})`);
  }
  const xml = await res.text();
  const matches = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)];
  return matches.map((m) => m[1].trim()).filter(Boolean);
}

async function main() {
  const customUrls = process.argv.slice(2).filter(Boolean);
  const urlList = customUrls.length > 0 ? customUrls : await getSitemapUrls();

  if (urlList.length === 0) {
    throw new Error("No URLs found to submit.");
  }

  const keyCheck = await fetch(KEY_LOCATION);
  const keyBody = (await keyCheck.text()).trim();
  if (!keyCheck.ok || keyBody !== KEY) {
    throw new Error(
      `IndexNow key file not ready at ${KEY_LOCATION} (status=${keyCheck.status}). Push and wait for Vercel deploy first.`
    );
  }

  const payload = {
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList,
  };

  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json; charset=utf-8",
    },
    body: JSON.stringify(payload),
  });

  console.log(`IndexNow status: ${res.status} ${res.statusText}`);
  console.log(`Submitted ${urlList.length} URL(s) to ${ENDPOINT}`);

  if (!res.ok) {
    const body = await res.text();
    if (body) console.log(body);
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
