import crypto from "crypto";
import { NextResponse } from "next/server";

export type BookedSlot = {
  kampAdi: string;
  girisTarihi: string;
  cikisTarihi: string;
  parsel: { satir: number; sutun: number };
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
  integerValue?: string;
  doubleValue?: number;
  mapValue?: { fields?: Record<string, FirestoreValue> };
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

    const url = `https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents/rezervasyonlar?pageSize=200`;
    const res = await fetch(url, {
      headers: { Authorization: `Bearer ${accessToken}` },
      next: { revalidate: 30 },
    });

    if (!res.ok) {
      return NextResponse.json(
        { configured: false, slots: [] as BookedSlot[] },
        { status: 200 }
      );
    }

    const data = (await res.json()) as {
      documents?: { fields?: Record<string, FirestoreValue> }[];
    };

    const today = new Date().toISOString().slice(0, 10);
    const slots: BookedSlot[] = [];

    for (const docItem of data.documents ?? []) {
      const f = docItem.fields;
      if (!f) continue;

      const durum = f.durum?.stringValue;
      const kampAdi = f.kampAdi?.stringValue;
      const girisTarihi = f.girisTarihi?.stringValue;
      const cikisTarihi = f.cikisTarihi?.stringValue;
      const parselFields = f.parsel?.mapValue?.fields;
      const satirRaw =
        parselFields?.satir?.integerValue ?? parselFields?.satir?.doubleValue;
      const sutunRaw =
        parselFields?.sutun?.integerValue ?? parselFields?.sutun?.doubleValue;

      if (
        durum !== "iptal" &&
        kampAdi &&
        girisTarihi &&
        cikisTarihi &&
        cikisTarihi >= today &&
        satirRaw !== undefined &&
        sutunRaw !== undefined
      ) {
        slots.push({
          kampAdi,
          girisTarihi,
          cikisTarihi,
          parsel: {
            satir: Number(satirRaw),
            sutun: Number(sutunRaw),
          },
        });
      }
    }

    return NextResponse.json({ configured: true, slots }, { status: 200 });
  } catch (error) {
    console.error("Availability API hatası:", error);
    return NextResponse.json(
      { configured: false, slots: [] as BookedSlot[] },
      { status: 200 }
    );
  }
}
