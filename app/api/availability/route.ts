import crypto from "crypto";
import { NextResponse } from "next/server";

export type BookedSlot = {
  kampAdi: string;
  girisTarihi: string;
  cikisTarihi: string;
  durum?: string;
};

function base64UrlEncode(input: string | Buffer): string {
  return Buffer.from(input)
    .toString("base64")
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");
}

async function getGoogleAccessToken(
  clientEmail: string,
  privateKey: string
): Promise<string | null> {
  const now = Math.floor(Date.now() / 1000);
  const header = base64UrlEncode(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const payload = base64UrlEncode(
    JSON.stringify({
      iss: clientEmail,
      scope: "https://www.googleapis.com/auth/datastore",
      aud: "https://oauth2.googleapis.com/token",
      exp: now + 3600,
      iat: now,
    })
  );

  const signingInput = `${header}.${payload}`;
  const signer = crypto.createSign("RSA-SHA256");
  signer.update(signingInput);
  const signature = base64UrlEncode(signer.sign(privateKey));
  const assertion = `${signingInput}.${signature}`;

  const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion,
    }),
  });

  if (!tokenRes.ok) return null;
  const tokenJson = (await tokenRes.json()) as { access_token?: string };
  return tokenJson.access_token ?? null;
}

type FirestoreValue = {
  stringValue?: string;
};

type FirestoreListResponse = {
  documents?: { fields?: Record<string, FirestoreValue> }[];
  nextPageToken?: string;
};

export async function GET() {
  const projectId = process.env.FIREBASE_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n");

  if (!projectId || !clientEmail || !privateKey) {
    return NextResponse.json(
      { configured: false, slots: [] as BookedSlot[] },
      { status: 200 }
    );
  }

  try {
    const accessToken = await getGoogleAccessToken(clientEmail, privateKey);
    if (!accessToken) {
      return NextResponse.json(
        { configured: false, slots: [] as BookedSlot[] },
        { status: 200 }
      );
    }

    const today = new Date().toISOString().slice(0, 10);
    const slots: BookedSlot[] = [];
    let pageToken: string | undefined = undefined;
    let safetyPages = 0;

    do {
      const params = new URLSearchParams({ pageSize: "300" });
      if (pageToken) params.set("pageToken", pageToken);

      const url = `https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents/rezervasyonlar?${params.toString()}`;
      const res = await fetch(url, {
        headers: { Authorization: `Bearer ${accessToken}` },
        next: { revalidate: 20 },
      });

      if (!res.ok) {
        return NextResponse.json(
          { configured: false, slots: [] as BookedSlot[] },
          { status: 200 }
        );
      }

      const data = (await res.json()) as FirestoreListResponse;

      for (const docItem of data.documents ?? []) {
        const f = docItem.fields;
        if (!f) continue;

        const durum = f.durum?.stringValue;
        const kampAdi = f.kampAdi?.stringValue || "";
        const girisTarihi = f.girisTarihi?.stringValue;
        const cikisTarihi = f.cikisTarihi?.stringValue;

        if (
          durum !== "iptal" &&
          girisTarihi &&
          cikisTarihi &&
          cikisTarihi >= today
        ) {
          slots.push({
            kampAdi,
            girisTarihi,
            cikisTarihi,
            durum,
          });
        }
      }

      pageToken = data.nextPageToken;
      safetyPages++;
    } while (pageToken && safetyPages < 10);

    return NextResponse.json({ configured: true, slots }, { status: 200 });
  } catch (error) {
    console.error("Availability API hatası:", error);
    return NextResponse.json(
      { configured: false, slots: [] as BookedSlot[] },
      { status: 200 }
    );
  }
}
