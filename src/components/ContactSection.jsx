import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, MessageSquare, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import {
  createGuestbookComment,
  downscaleAvatarImage,
  fetchGuestbookComments,
  isSupabaseConfigured,
  sendContactMessage,
} from '../lib/supabase';
import ScrambleHeading from './ScrambleHeading';

gsap.registerPlugin(ScrollTrigger);

function formatRelativeTime(isoDate) {
  const ts = Date.parse(isoDate);
  if (Number.isNaN(ts)) return 'recently';
  const mins = Math.round((Date.now() - ts) / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins} min ago`;
  if (mins < 1440) return `${Math.round(mins / 60)} h ago`;
  return `${Math.round(mins / 1440)} d ago`;
}

export default function ContactSection({ onOpenTelegram, onUiInteraction }) {
  const sectionRef = useRef(null);
  const fileInputRef = useRef(null);

  // Contact form state
  const [cName, setCName] = useState('');
  const [cEmail, setCEmail] = useState('');
  const [cMessage, setCMessage] = useState('');
  const [contactBusy, setContactBusy] = useState(false);
  const [contactToast, setContactToast] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Guestbook state
  const [comments, setComments] = useState([]);
  const [storageMode, setStorageMode] = useState(isSupabaseConfigured ? 'supabase' : 'local');
  const [setupNeeded, setSetupNeeded] = useState(false);
  const [gName, setGName] = useState('');
  const [gBody, setGBody] = useState('');
  const [avatarBlob, setAvatarBlob] = useState(null);
  const [avatarPreviewUrl, setAvatarPreviewUrl] = useState('');
  const [guestBusy, setGuestBusy] = useState(false);
  const [guestToast, setGuestToast] = useState('');

  useEffect(() => {
    let active = true;
    fetchGuestbookComments().then((res) => {
      if (!active) return;
      setComments(res.comments);
      setStorageMode(res.mode);
      setSetupNeeded(Boolean(res.setupNeeded));
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.from('.contact-grid .panel', {
        y: 32,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.contact-grid',
          start: 'top 84%',
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  const handleCopyEmail = async () => {
    onUiInteraction?.();
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setContactToast(`Email: ${PROFILE.email}`);
    }
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    if (!cName.trim() || !cEmail.trim() || !cMessage.trim()) return;
    onUiInteraction?.();
    setContactBusy(true);
    setContactToast('');
    try {
      const res = await sendContactMessage({
        senderName: cName,
        senderEmail: cEmail,
        message: cMessage,
        fallbackEmail: PROFILE.email,
      });
      if (res.mode === 'supabase') {
        setContactToast('Message delivered to Supabase! Thank you for reaching out.');
      } else {
        setContactToast('Opening your email client to send the message...');
      }
      setCName('');
      setCEmail('');
      setCMessage('');
    } finally {
      setContactBusy(false);
    }
  };

  const handleAvatarChange = async (e) => {
    const file = e.target.files?.[0];
    setAvatarBlob(null);
    setAvatarPreviewUrl('');
    setGuestToast('');

    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      setGuestToast('Profile image must be 5 MB or smaller.');
      e.target.value = '';
      return;
    }

    try {
      const { blob, dataUrl } = await downscaleAvatarImage(file, 128);
      setAvatarBlob(blob);
      setAvatarPreviewUrl(dataUrl);
    } catch {
      setGuestToast('Could not read that image file.');
      e.target.value = '';
    }
  };

  const clearAvatar = () => {
    setAvatarBlob(null);
    setAvatarPreviewUrl('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleGuestbookSubmit = async (e) => {
    e.preventDefault();
    if (!gName.trim() || !gBody.trim()) return;
    onUiInteraction?.();
    setGuestBusy(true);
    setGuestToast('');

    try {
      const { comment, mode } = await createGuestbookComment({
        authorName: gName,
        body: gBody,
        avatarBlob,
        avatarDataUrl: avatarPreviewUrl,
      });

      setComments((prev) => {
        const pinned = prev.filter((item) => item.is_pinned);
        const rest = prev.filter((item) => !item.is_pinned);
        return [...pinned, comment, ...rest];
      });
      setStorageMode(mode);
      setGName('');
      setGBody('');
      clearAvatar();
      setGuestToast('Comment posted. Thank you!');
    } finally {
      setGuestBusy(false);
    }
  };

  return (
    <section id="contact" className="section contact" ref={sectionRef}>
      <div className="container">
        <ScrambleHeading text="Contact Me" />

        <div className="contact-grid">
          <div className="contact-left">
            <div className="panel">
              <h3 className="panel-title">Get in Touch</h3>
              <p className="panel-sub">Have a project in mind or a question? Send me a direct message.</p>

              <form className="form" onSubmit={handleContactSubmit} autoComplete="on">
                <label htmlFor="cName">Name</label>
                <input
                  id="cName"
                  name="name"
                  type="text"
                  required
                  maxLength={60}
                  autoComplete="name"
                  placeholder="Your name"
                  value={cName}
                  onChange={(e) => setCName(e.target.value)}
                />

                <label htmlFor="cEmail">Email</label>
                <input
                  id="cEmail"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={cEmail}
                  onChange={(e) => setCEmail(e.target.value)}
                />

                <label htmlFor="cMsg">Message</label>
                <textarea
                  id="cMsg"
                  name="message"
                  rows={4}
                  required
                  maxLength={1000}
                  placeholder="Write your message..."
                  value={cMessage}
                  onChange={(e) => setCMessage(e.target.value)}
                />

                <button type="submit" className="btn btn-primary btn-block" disabled={contactBusy}>
                  <Send size={16} aria-hidden="true" />
                  <span>{contactBusy ? 'Sending...' : 'Send Message'}</span>
                </button>
              </form>
              <p className="toast" role="status" aria-live="polite">
                {contactToast}
              </p>
            </div>

            <div className="panel">
              <h3 className="panel-title mono">FIND ME</h3>
              <ul className="findme-list">
                <li>
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="findme-row"
                    onClick={onUiInteraction}
                  >
                    <span className="fm-name">GitHub</span>
                    <span className="fm-val">{PROFILE.githubHandle}</span>
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    className="findme-row"
                    onClick={() => {
                      onUiInteraction?.();
                      onOpenTelegram();
                    }}
                  >
                    <span className="fm-name">Telegram</span>
                    <span className="fm-val">{PROFILE.telegramHandle} · View QR</span>
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </button>
                </li>
                <li>
                  <a
                    href={PROFILE.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="findme-row"
                    onClick={onUiInteraction}
                  >
                    <span className="fm-name">Facebook</span>
                    <span className="fm-val">{PROFILE.facebookLabel}</span>
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                </li>
                <li className="findme-email">
                  <a href={`mailto:${PROFILE.email}`} className="findme-row">
                    <span className="fm-name">Email</span>
                    <span className="fm-val">{PROFILE.email}</span>
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                  <button type="button" className="copy-btn" onClick={handleCopyEmail}>
                    {copiedEmail ? 'Copied!' : 'Copy'}
                  </button>
                </li>
                <li>
                  <a href={PROFILE.phoneHref} className="findme-row">
                    <span className="fm-name">Phone</span>
                    <span className="fm-val">{PROFILE.phones.join(' / ')}</span>
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="contact-right">
            <div className="panel">
              <div className="panel-head-row">
                <h3 className="panel-title">
                  <MessageSquare size={19} className="blue" aria-hidden="true" />
                  <span>Comments ({comments.length})</span>
                </h3>
                <span className={`mode-badge${storageMode === 'supabase' ? ' is-live' : ''}`}>
                  {storageMode === 'supabase' ? 'Live · Supabase' : 'Local Storage'}
                </span>
              </div>
              {setupNeeded && (
                <p className="panel-sub">
                  Run <code className="mono">supabase/schema.sql</code> in your Supabase SQL Editor to enable shared cloud comments.
                </p>
              )}

              <form className="form" onSubmit={handleGuestbookSubmit} autoComplete="off">
                <label htmlFor="gName">Name</label>
                <input
                  id="gName"
                  type="text"
                  required
                  maxLength={40}
                  placeholder="Enter your name"
                  value={gName}
                  onChange={(e) => setGName(e.target.value)}
                />

                <label htmlFor="gText">Comment</label>
                <textarea
                  id="gText"
                  rows={3}
                  required
                  maxLength={320}
                  placeholder="Write your comment here..."
                  value={gBody}
                  onChange={(e) => setGBody(e.target.value)}
                />

                <label htmlFor="commentAvatarInput">Profile Photo (optional)</label>
                <div className="file-box">
                  <div>
                    <input
                      ref={fileInputRef}
                      type="file"
                      id="commentAvatarInput"
                      accept="image/jpeg,image/png,image/webp,image/gif"
                      onChange={handleAvatarChange}
                    />
                    <div className="file-help">Max 5MB · optional avatar</div>
                  </div>
                  {avatarPreviewUrl && (
                    <div className="avatar-preview-chip">
                      <img src={avatarPreviewUrl} alt="Selected avatar preview" width="38" height="38" />
                      <button type="button" className="avatar-clear-btn" onClick={clearAvatar}>
                        Remove
                      </button>
                    </div>
                  )}
                </div>

                <button type="submit" className="btn btn-primary btn-block" disabled={guestBusy}>
                  {guestBusy ? 'Posting...' : 'Post Comment'}
                </button>
              </form>

              <p className="toast" role="status" aria-live="polite">
                {guestToast}
              </p>

              <ul className="comments-list">
                {comments.map((item) => (
                  <li key={item.id} className={`comment${item.is_pinned ? ' is-pinned' : ''}`}>
                    {item.avatar_url ? (
                      <img
                        src={item.avatar_url}
                        alt=""
                        width="40"
                        height="40"
                        className="comment-avatar"
                        loading="lazy"
                      />
                    ) : (
                      <div className="comment-avatar" aria-hidden="true">
                        {(item.author_name?.[0] || '?').toUpperCase()}
                      </div>
                    )}
                    <div>
                      <div className="comment-head">
                        <span className="comment-name">{item.author_name}</span>
                        {item.is_pinned && <span className="author-pill">Author</span>}
                        <span className="comment-time">{formatRelativeTime(item.created_at)}</span>
                      </div>
                      <p className="comment-text">{item.body}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
