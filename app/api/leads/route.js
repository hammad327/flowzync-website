// POST /api/leads — public: the contact form and Zync both post here.
import { validReplyEmail } from '@/lib/replyEmail';
import { createLead, usingDatabase } from '@/lib/leads';
import { notifyNewLead } from '@/lib/notify';
import { verifyChallenge } from '@/lib/challenge';

// A memory-only record can vanish on a serverless instance. Require an
// accepted notification before acknowledging that path in production.
async function deliverFallback(lead) {
  try {
    const result = await notifyNewLead(lead);
    if (result?.sent) return Response.json({ ok: true, id: lead.id, degraded: true });
  } catch {
    console.error('Lead fallback delivery failed');
  }
  return Response.json({
    ok: false, error: 'We could not confirm delivery. Please retry or email us directly.',
  }, { status: 503 });
}

export async function POST(req) {
  try {
    const body = await req.json();

    // Spam check runs before anything is stored or emailed.
    const failed = verifyChallenge({
      token: body.captchaToken,
      answer: body.captchaAnswer,
      honeypot: body.website,          // hidden field, must stay empty
      startedAt: body.startedAt,
    });
    if (failed) {
      console.warn('Blocked a submission:', failed);
      return Response.json(
        {
          ok: false,
          error:
            failed === 'wrong-answer'
              ? "That answer wasn't quite right — please try again."
              : 'We could not verify that submission. Please answer the new question and try again.',
          hint: `captcha-${failed}`,
        },
        { status: 400 }
      );
    }

    const name = typeof body.name === 'string' && body.name.trim();
    const phone = typeof body.phone === 'string' && body.phone.trim();
    const email = typeof body.email === 'string' && body.email.trim();
    const phoneOnly = body.source === 'chatbot' && phone && !email;
    if (!name || (!phoneOnly && !validReplyEmail(email))) {
      return Response.json({ ok: false, error: !name ? 'Please enter your name.' : 'Please enter a valid reply email.' }, { status: 400 });
    }
    const lead = await createLead({ ...body, status: 'New' });
    if (lead.alreadySaved) return Response.json({ ok: true, id: lead.id });
    if (!usingDatabase && process.env.NODE_ENV === 'production') return deliverFallback(lead);
    // Email notification is best-effort: a mail failure must never
    // lose the lead, because the record is already stored.
    notifyNewLead(lead)
      .then((r) => { if (!r.sent) console.warn('Lead saved but not emailed:', r.reason); })
      .catch((e) => console.error('Lead email failed:', e));
    return Response.json({ ok: true, id: lead.id });
  } catch (err) {
    if (err.degraded && err.lead) return deliverFallback(err.lead);

    // Full detail goes to the server log (Vercel → Logs), never to the
    // visitor. But a short diagnostic hint is safe and saves a lot of
    // guesswork while you are setting the site up.
    console.error('Lead capture failed:', err);

    let hint;
    const body = err.supabaseBody || '';
    if (/relation .* does not exist|PGRST205|Could not find the table/i.test(body)) {
      hint = 'table-missing';        // the SQL in SETUP-LEADS.md has not been run
    } else if (err.supabaseStatus === 401 || err.supabaseStatus === 403 || /JWT|apikey|Invalid API key/i.test(body)) {
      hint = 'bad-key';             // wrong key, or the publishable one instead of the secret
    } else if (/column .* does not exist|PGRST204/i.test(body)) {
      hint = 'schema-mismatch';     // table exists but the columns do not match
    } else if (err.supabaseStatus) {
      hint = 'database-error';
    } else if (/fetch failed|ENOTFOUND|ECONNREFUSED|Failed to fetch/i.test(String(err.message))) {
      hint = 'cannot-reach-database'; // SUPABASE_URL wrong, or trailing slash
    } else if (/at least a name/i.test(String(err.message))) {
      hint = 'invalid-input';         // no name, email or phone supplied
    } else {
      hint = 'unknown';
    }

    return Response.json(
      {
        ok: false,
        error: 'We could not save that. Please try again, or email us directly.',
        hint,
      },
      { status: 400 }
    );
  }
}
