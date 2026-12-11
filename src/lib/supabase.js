import { createClient } from '@supabase/supabase-js';

const supabaseUrl = (import.meta.env.VITE_SUPABASE_URL || '').trim();
const supabaseKey = (
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  import.meta.env.VITE_SUPABASE_ANON_KEY ||
  ''
).trim();

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseKey);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseKey, {
      auth: { persistSession: false },
    })
  : null;

const LOCAL_COMMENTS_KEY = 'sokun_portfolio_comments_v2';

const SEED_COMMENT = {
  id: 'seed-author-1',
  author_name: 'Sokun En',
  body: 'Welcome to my redesigned portfolio! Feel free to leave a comment or connect with me via Telegram.',
  avatar_url: null,
  is_pinned: true,
  created_at: '2026-12-10T00:00:00.000Z',
};

function readLocalComments() {
  try {
    const raw = localStorage.getItem(LOCAL_COMMENTS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    const list = Array.isArray(parsed) ? parsed : [];
    if (!list.some((item) => item.is_pinned)) {
      return [SEED_COMMENT, ...list];
    }
    return list;
  } catch {
    return [SEED_COMMENT];
  }
}

function writeLocalComments(list) {
  try {
    localStorage.setItem(LOCAL_COMMENTS_KEY, JSON.stringify(list));
  } catch {
    // Ignore storage quota errors in fallback mode
  }
}

export function downscaleAvatarImage(file, size = 128) {
  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext('2d');
      const minSide = Math.min(img.width, img.height);
      const sx = (img.width - minSide) / 2;
      const sy = (img.height - minSide) / 2;
      ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);
      URL.revokeObjectURL(objectUrl);

      canvas.toBlob(
        (blob) => {
          const dataUrl = canvas.toDataURL('image/jpeg', 0.84);
          resolve({ blob, dataUrl });
        },
        'image/jpeg',
        0.84
      );
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error('Could not decode selected image.'));
    };
    img.src = objectUrl;
  });
}

export async function fetchGuestbookComments() {
  if (supabase) {
    const { data, error } = await supabase
      .from('guestbook_comments')
      .select('id, author_name, body, avatar_url, is_pinned, created_at')
      .order('is_pinned', { ascending: false })
      .order('created_at', { ascending: false })
      .limit(60);

    if (!error && Array.isArray(data)) {
      return {
        comments: data.length > 0 ? data : [SEED_COMMENT],
        mode: 'supabase',
        setupNeeded: false,
      };
    }

    return {
      comments: readLocalComments(),
      mode: 'local',
      setupNeeded: true,
    };
  }

  return {
    comments: readLocalComments(),
    mode: 'local',
    setupNeeded: false,
  };
}

export async function createGuestbookComment({ authorName, body, avatarBlob, avatarDataUrl }) {
  const cleanName = authorName.trim().slice(0, 40);
  const cleanBody = body.trim().slice(0, 320);

  if (supabase) {
    let uploadedAvatarUrl = null;

    if (avatarBlob) {
      const fileName = `public/${Date.now()}-${Math.random().toString(36).slice(2, 9)}.jpg`;
      const { error: uploadErr } = await supabase.storage
        .from('comment-avatars')
        .upload(fileName, avatarBlob, {
          contentType: 'image/jpeg',
          upsert: false,
        });

      if (!uploadErr) {
        const { data: pub } = supabase.storage.from('comment-avatars').getPublicUrl(fileName);
        if (pub?.publicUrl) {
          uploadedAvatarUrl = pub.publicUrl;
        }
      }
    }

    const { data, error } = await supabase
      .from('guestbook_comments')
      .insert({
        author_name: cleanName,
        body: cleanBody,
        avatar_url: uploadedAvatarUrl,
        is_pinned: false,
      })
      .select('id, author_name, body, avatar_url, is_pinned, created_at')
      .single();

    if (!error && data) {
      return { comment: data, mode: 'supabase' };
    }
  }

  const fallbackComment = {
    id: `local-${Date.now()}`,
    author_name: cleanName,
    body: cleanBody,
    avatar_url: avatarDataUrl || null,
    is_pinned: false,
    created_at: new Date().toISOString(),
  };

  const existing = readLocalComments();
  const updated = [
    ...existing.filter((c) => c.is_pinned),
    fallbackComment,
    ...existing.filter((c) => !c.is_pinned),
  ];
  writeLocalComments(updated);

  return { comment: fallbackComment, mode: 'local' };
}

export async function sendContactMessage({ senderName, senderEmail, message, fallbackEmail }) {
  const cleanName = senderName.trim().slice(0, 60);
  const cleanEmail = senderEmail.trim().slice(0, 254);
  const cleanMsg = message.trim().slice(0, 1000);

  if (supabase) {
    const { error } = await supabase.from('contact_messages').insert({
      sender_name: cleanName,
      sender_email: cleanEmail,
      message: cleanMsg,
    });

    if (!error) {
      return { mode: 'supabase' };
    }
  }

  const subject = encodeURIComponent(`Portfolio inquiry from ${cleanName}`);
  const body = encodeURIComponent(`${cleanMsg}\n\nFrom: ${cleanName} <${cleanEmail}>`);
  window.location.href = `mailto:${fallbackEmail}?subject=${subject}&body=${body}`;
  return { mode: 'mailto' };
}
