export const dynamic = 'force-dynamic';
export const preferredRegion = 'fra1';
const URL_ = process.env.APPS_SCRIPT_URL;
const SECRET = process.env.SCRIPT_SECRET || 'ramy-amira';
const VIEW_PASSWORD = process.env.VIEW_PASSWORD || 'ramy2026';

export async function POST(req) {
  try {
    if (!URL_) {
      return Response.json({ ok: false, error: 'APPS_SCRIPT_URL is not configured' }, { status: 500 });
    }
    const { name, message } = await req.json();
    if (!name?.trim() || !message?.trim()) {
      return Response.json({ ok: false, error: 'Missing name or message' }, { status: 400 });
    }
    const r = await fetch(URL_, {
      method: 'POST',
      redirect: 'follow',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({
        secret: SECRET,
        name: name.trim().slice(0, 60),
        message: message.trim().slice(0, 1000),
      }),
    });
    const text = await r.text();
    let j;
    try {
      j = JSON.parse(text);
    } catch {
      return Response.json({ ok: false, error: 'Apps Script did not return valid JSON (check Web App access: Anyone)' }, { status: 502 });
    }
    return Response.json(j, { status: j.ok ? 200 : 500 });
  } catch (err) {
    return Response.json({ ok: false, error: err?.message || 'Failed to send message' }, { status: 500 });
  }
}

export async function GET(req) {
  if (req.headers.get('x-pass') !== VIEW_PASSWORD) {
    return Response.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }
  if (!URL_) {
    return Response.json({ ok: false, error: 'APPS_SCRIPT_URL is not configured' }, { status: 500 });
  }
  try {
    const r = await fetch(`${URL_}?secret=${encodeURIComponent(SECRET)}`, { cache: 'no-store', redirect: 'follow' });
    const text = await r.text();
    const j = JSON.parse(text);
    return Response.json(j, { status: j.ok ? 200 : 500 });
  } catch (err) {
    return Response.json({ ok: false, error: err?.message || 'Failed to load messages' }, { status: 500 });
  }
}
