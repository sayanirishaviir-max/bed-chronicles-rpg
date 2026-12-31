import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Heart,
  Lightbulb,
  LogIn,
  MessageCircle,
  Mic,
  MicOff,
  PhoneOff,
  Plus,
  Send,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import { PlayerSave } from '../game/types';
import { auth } from '../services/firebaseClient';
import {
  appendCollabContribution,
  connectOnlineGoogle,
  contributeToCrisis,
  createCollabItem,
  CreationCategory,
  CRISIS_TEMPLATES,
  deleteVoiceSignal,
  getOnlineRoomKey,
  isOnlineVerified,
  OnlineCreation,
  OnlineCrisis,
  OnlineMessage,
  OnlinePresence,
  sendChatMessage,
  sendVoiceSignal,
  subscribeChatMessages,
  subscribeCreations,
  subscribeCrises,
  subscribePresence,
  subscribeVoiceSignals,
  triggerGroupCrisis,
  upsertPresence,
  upvoteCollabItem,
  VoiceSignal,
} from '../services/multiplayerService';

export type OnlineHubTab = 'chat' | 'collab' | 'crisis' | 'voice';

interface OnlineHubModalProps {
  save: PlayerSave;
  initialTab?: OnlineHubTab;
  playerPos: { roomId: string; x: number; y: number };
  onClose: () => void;
  onOnlineConnected: (roomKey: string) => void;
  onMicStatusChange: (active: boolean) => void;
  onEarnReward: (xp: number, label: string) => void;
}

const RTC_CONFIG: RTCConfiguration = {
  iceServers: [{ urls: 'stun:stun.l.google.com:19302' }],
};

const CATEGORY_META: Record<CreationCategory, { label: string; badge: string }> = {
  lesson_plan: { label: 'Lesson Plan', badge: 'bg-sky-100 text-sky-800' },
  tlm: { label: 'TLM', badge: 'bg-amber-100 text-amber-800' },
  story: { label: 'Story', badge: 'bg-purple-100 text-purple-800' },
  idea: { label: 'Idea', badge: 'bg-emerald-100 text-emerald-800' },
};

export function OnlineHubModal({
  save,
  initialTab = 'chat',
  playerPos,
  onClose,
  onOnlineConnected,
  onMicStatusChange,
  onEarnReward,
}: OnlineHubModalProps) {
  const [tab, setTab] = useState<OnlineHubTab>(initialTab);
  const [verified, setVerified] = useState<boolean>(() => isOnlineVerified());
  const [authBusy, setAuthBusy] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const [peers, setPeers] = useState<OnlinePresence[]>([]);
  const [messages, setMessages] = useState<OnlineMessage[]>([]);
  const [creations, setCreations] = useState<OnlineCreation[]>([]);
  const [crises, setCrises] = useState<OnlineCrisis[]>([]);

  // Chat state
  const [chatText, setChatText] = useState('');
  const [chatBusy, setChatBusy] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Co-Create state
  const [newCategory, setNewCategory] = useState<CreationCategory>('lesson_plan');
  const [newTitle, setNewTitle] = useState('');
  const [newBody, setNewBody] = useState('');
  const [collabBusy, setCollabBusy] = useState(false);
  const [contribDrafts, setContribDrafts] = useState<Record<string, string>>({});

  // Crisis state
  const [crisisBusy, setCrisisBusy] = useState<string | null>(null);

  // Voice Mic (WebRTC P2P) state
  const [voiceConnected, setVoiceConnected] = useState(false);
  const [micMuted, setMicMuted] = useState(false);
  const [micLevel, setMicLevel] = useState(0);
  const [voiceStatus, setVoiceStatus] = useState('');
  const localStreamRef = useRef<MediaStream | null>(null);
  const peerConnsRef = useRef<Map<string, RTCPeerConnection>>(new Map());
  const audioElsRef = useRef<Map<string, HTMLAudioElement>>(new Map());
  const meterFrameRef = useRef<number | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const voiceUnsubRef = useRef<(() => void) | null>(null);

  const roomKey = useMemo(
    () => getOnlineRoomKey(save.session, save.currentSemester || 1),
    [save.session, save.currentSemester]
  );
  const myUid = auth.currentUser?.uid || '';

  const otherPeers = useMemo(
    () => peers.filter((p) => p.uid !== myUid),
    [peers, myUid]
  );

  // Subscribe to real Firestore room data once verified
  useEffect(() => {
    if (!verified) return;
    setErrorMsg('');

    void upsertPresence(roomKey, {
      studentName: save.playerName,
      rollNumber: save.rollNumber,
      avatarId: save.avatarId || 'scholar_m',
      roomId: playerPos.roomId,
      x: playerPos.x,
      y: playerPos.y,
      micActive: voiceConnected && !micMuted,
    });

    const unsubPresence = subscribePresence(roomKey, setPeers, (err) => {
      console.error('Presence sync error:', err);
    });
    const unsubChat = subscribeChatMessages(roomKey, setMessages, (err) => {
      console.error('Chat sync error:', err);
    });
    const unsubCreations = subscribeCreations(roomKey, setCreations, (err) => {
      console.error('Creations sync error:', err);
    });
    const unsubCrises = subscribeCrises(roomKey, setCrises, (err) => {
      console.error('Crises sync error:', err);
    });

    return () => {
      unsubPresence();
      unsubChat();
      unsubCreations();
      unsubCrises();
    };
  }, [verified, roomKey, save.playerName, save.rollNumber, save.avatarId, playerPos.roomId, playerPos.x, playerPos.y, voiceConnected, micMuted]);

  useEffect(() => {
    if (tab === 'chat') {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, tab]);

  const stopVoiceChat = useCallback(() => {
    if (voiceUnsubRef.current) {
      voiceUnsubRef.current();
      voiceUnsubRef.current = null;
    }
    if (meterFrameRef.current !== null) {
      cancelAnimationFrame(meterFrameRef.current);
      meterFrameRef.current = null;
    }
    if (audioCtxRef.current) {
      void audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
    peerConnsRef.current.forEach((pc, peerUid) => {
      void sendVoiceSignal(roomKey, save.playerName, peerUid, 'bye', '');
      pc.close();
    });
    peerConnsRef.current.clear();
    audioElsRef.current.forEach((el) => {
      el.srcObject = null;
      el.remove();
    });
    audioElsRef.current.clear();
    if (localStreamRef.current) {
      localStreamRef.current.getTracks().forEach((t) => t.stop());
      localStreamRef.current = null;
    }
    setVoiceConnected(false);
    setMicMuted(false);
    setMicLevel(0);
    setVoiceStatus('');
    onMicStatusChange(false);
  }, [roomKey, save.playerName, onMicStatusChange]);

  useEffect(() => {
    return () => {
      stopVoiceChat();
    };
  }, [stopVoiceChat]);

  const createPeerConnection = useCallback(
    (peerUid: string): RTCPeerConnection => {
      const existing = peerConnsRef.current.get(peerUid);
      if (existing) return existing;
      const pc = new RTCPeerConnection(RTC_CONFIG);

      if (localStreamRef.current) {
        localStreamRef.current.getTracks().forEach((track) => {
          pc.addTrack(track, localStreamRef.current!);
        });
      }

      pc.onicecandidate = (evt) => {
        if (evt.candidate) {
          void sendVoiceSignal(
            roomKey,
            save.playerName,
            peerUid,
            'candidate',
            JSON.stringify(evt.candidate)
          );
        }
      };

      pc.ontrack = (evt) => {
        let el = audioElsRef.current.get(peerUid);
        if (!el) {
          el = document.createElement('audio');
          el.autoplay = true;
          el.setAttribute('playsinline', 'true');
          document.body.appendChild(el);
          audioElsRef.current.set(peerUid, el);
        }
        el.srcObject = evt.streams[0];
        void el.play().catch(() => {});
      };

      pc.onconnectionstatechange = () => {
        if (['disconnected', 'failed', 'closed'].includes(pc.connectionState)) {
          const audioEl = audioElsRef.current.get(peerUid);
          if (audioEl) {
            audioEl.srcObject = null;
            audioEl.remove();
            audioElsRef.current.delete(peerUid);
          }
          peerConnsRef.current.delete(peerUid);
        }
      };

      peerConnsRef.current.set(peerUid, pc);
      return pc;
    },
    [roomKey, save.playerName]
  );

  const handleIncomingSignal = useCallback(
    async (signal: VoiceSignal) => {
      try {
        if (signal.kind === 'offer') {
          const pc = createPeerConnection(signal.fromUid);
          await pc.setRemoteDescription(new RTCSessionDescription(JSON.parse(signal.payload)));
          const answer = await pc.createAnswer();
          await pc.setLocalDescription(answer);
          await sendVoiceSignal(roomKey, save.playerName, signal.fromUid, 'answer', JSON.stringify(answer));
        } else if (signal.kind === 'answer') {
          const pc = peerConnsRef.current.get(signal.fromUid);
          if (pc && pc.signalingState !== 'stable') {
            await pc.setRemoteDescription(new RTCSessionDescription(JSON.parse(signal.payload)));
          }
        } else if (signal.kind === 'candidate') {
          const pc = peerConnsRef.current.get(signal.fromUid);
          if (pc) {
            await pc.addIceCandidate(new RTCIceCandidate(JSON.parse(signal.payload)));
          }
        } else if (signal.kind === 'bye') {
          const pc = peerConnsRef.current.get(signal.fromUid);
          if (pc) {
            pc.close();
            peerConnsRef.current.delete(signal.fromUid);
          }
        }
      } catch (err) {
        console.error('WebRTC signal error:', err);
      } finally {
        void deleteVoiceSignal(roomKey, signal.id);
      }
    },
    [createPeerConnection, roomKey, save.playerName]
  );

  const startVoiceChat = async () => {
    if (!verified) return;
    setErrorMsg('');
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      localStreamRef.current = stream;

      // Setup live mic volume meter
      const audioCtx = new AudioContext();
      audioCtxRef.current = audioCtx;
      const source = audioCtx.createMediaStreamSource(stream);
      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);
      const buf = new Uint8Array(analyser.frequencyBinCount);
      const tick = () => {
        analyser.getByteFrequencyData(buf);
        const avg = buf.reduce((a, b) => a + b, 0) / buf.length;
        setMicLevel(Math.min(100, Math.round((avg / 90) * 100)));
        meterFrameRef.current = requestAnimationFrame(tick);
      };
      meterFrameRef.current = requestAnimationFrame(tick);

      // Subscribe to incoming WebRTC signals
      voiceUnsubRef.current = subscribeVoiceSignals(roomKey, (sig) => {
        void handleIncomingSignal(sig);
      });

      setVoiceConnected(true);
      setMicMuted(false);
      onMicStatusChange(true);
      setVoiceStatus('ভয়েস চ্যাট চালু হয়েছে! একই সেমিস্টারের অনলাইন বন্ধুদের সাথে কথা বলো।');

      // Offer connection to any peers already online with mic active (deterministic tie-break)
      for (const peer of otherPeers) {
        if (peer.micActive && myUid < peer.uid) {
          const pc = createPeerConnection(peer.uid);
          const offer = await pc.createOffer();
          await pc.setLocalDescription(offer);
          await sendVoiceSignal(roomKey, save.playerName, peer.uid, 'offer', JSON.stringify(offer));
        }
      }
    } catch {
      setErrorMsg('মাইক্রোফোন অনুমতি পাওয়া যায়নি। ব্রাউজারে Mic Allow করে আবার চেষ্টা করো।');
    }
  };

  const toggleMicMute = () => {
    const stream = localStreamRef.current;
    if (!stream) return;
    const nextMuted = !micMuted;
    stream.getAudioTracks().forEach((t) => {
      t.enabled = !nextMuted;
    });
    setMicMuted(nextMuted);
    onMicStatusChange(!nextMuted);
  };

  const handleGoogleConnect = async () => {
    setAuthBusy(true);
    setErrorMsg('');
    try {
      await connectOnlineGoogle();
      setVerified(true);
      onOnlineConnected(roomKey);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Google কানেকশন সম্পন্ন হয়নি। আবার চেষ্টা করো।'
      );
    } finally {
      setAuthBusy(false);
    }
  };

  const handleSendChat = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatText.trim() || chatBusy) return;
    setChatBusy(true);
    try {
      await sendChatMessage(roomKey, save.playerName, save.rollNumber, chatText);
      setChatText('');
    } catch {
      setErrorMsg('মেসেজ পাঠানো যায়নি। ইন্টারনেট সংযোগ পরীক্ষা করো।');
    } finally {
      setChatBusy(false);
    }
  };

  const handleCreateCollab = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newBody.trim() || collabBusy) return;
    setCollabBusy(true);
    try {
      await createCollabItem(roomKey, {
        authorName: save.playerName,
        authorRoll: save.rollNumber,
        category: newCategory,
        title: newTitle,
        body: newBody,
      });
      setNewTitle('');
      setNewBody('');
      onEarnReward(15, '+15 XP Co-Create!');
    } catch {
      setErrorMsg('নতুন প্রজেক্ট তৈরি করা যায়নি।');
    } finally {
      setCollabBusy(false);
    }
  };

  const handleAddContrib = async (itemId: string) => {
    const draft = (contribDrafts[itemId] || '').trim();
    if (!draft) return;
    try {
      await appendCollabContribution(roomKey, itemId, save.playerName, draft);
      setContribDrafts((prev) => ({ ...prev, [itemId]: '' }));
      onEarnReward(10, '+10 XP Teamwork!');
    } catch {
      setErrorMsg('অবদান যোগ করা যায়নি।');
    }
  };

  const handleTriggerCrisis = async () => {
    setCrisisBusy('new');
    try {
      await triggerGroupCrisis(roomKey, save.playerName);
    } catch {
      setErrorMsg('নতুন গ্রুপ পরিস্থিতি তৈরি করা যায়নি।');
    } finally {
      setCrisisBusy(null);
    }
  };

  const handleContributeCrisis = async (crisis: OnlineCrisis, label: string, points: number) => {
    setCrisisBusy(crisis.id);
    try {
      const solved = await contributeToCrisis(roomKey, crisis.id, save.playerName, label, points);
      onEarnReward(solved ? 45 : 15, solved ? '+45 XP Crisis Solved!' : '+15 XP Team Help!');
    } catch {
      setErrorMsg('সমাধান আপডেট করা যায়নি।');
    } finally {
      setCrisisBusy(null);
    }
  };

  const activeCrisisCount = crises.filter((c) => c.status === 'active').length;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B121A]/85 p-2.5 sm:p-5 backdrop-blur-sm">
      <div className="flex h-[90vh] max-h-[760px] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-[#D9A441]/45 bg-[#FAF7F0] text-[#18222F] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between bg-gradient-to-r from-[#18222F] to-[#243447] px-5 py-3.5 text-[#FAF7F0]">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#D9A441]/20 border border-[#D9A441]/50">
              <Users className="h-5 w-5 text-[#F5D280]" />
            </div>
            <div>
              <h2 className="text-base font-bold leading-tight">
                Online Campus Hub
              </h2>
              <p className="text-[11px] text-[#FAF7F0]/75">
                Session {save.session || '2025-2027'} • Sem {save.currentSemester} •{' '}
                {verified ? `${peers.length} Online` : 'Offline'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Online Hub"
            className="rounded-xl p-2 hover:bg-white/10 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Auth Gate */}
        {!verified ? (
          <div className="flex flex-1 flex-col items-center justify-center p-6 text-center space-y-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#D9A441]/15 border border-[#D9A441]/40">
              <Sparkles className="h-8 w-8 text-[#B7791F]" />
            </div>
            <h3 className="text-xl font-extrabold text-[#18222F]">
              বন্ধুদের সাথে লাইভ যুক্ত হও
            </h3>
            <p className="max-w-md text-sm leading-relaxed text-[#475569]">
              একই সেশন ও সেমিস্টারের শিক্ষার্থীদের সাথে লাইভ চ্যাট, একসাথে নতুন প্রজেক্ট তৈরি, হঠাৎ আসা গ্রুপ সমস্যা সমাধান এবং সরাসরি মাইক্রোফোন ভয়েস চ্যাট ব্যবহার করতে Google দিয়ে একবার নিরাপদভাবে কানেক্ট করো।
            </p>
            {errorMsg && (
              <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-2 text-xs font-semibold text-rose-700">
                {errorMsg}
              </div>
            )}
            <button
              type="button"
              onClick={handleGoogleConnect}
              disabled={authBusy}
              className="inline-flex items-center gap-2 rounded-2xl bg-[#18222F] px-6 py-3 text-sm font-bold text-[#F5D280] shadow-lg hover:brightness-110 disabled:opacity-60 cursor-pointer"
            >
              <LogIn className="h-4 w-4" />
              {authBusy ? 'Connecting...' : 'Connect Online with Google'}
            </button>
          </div>
        ) : (
          <>
            {/* Tab Bar */}
            <div className="grid grid-cols-4 border-b border-[#18222F]/12 bg-white px-2 pt-2">
              {(
                [
                  { id: 'chat', label: 'Chat', icon: MessageCircle },
                  { id: 'collab', label: 'Co-Create', icon: Lightbulb },
                  {
                    id: 'crisis',
                    label: activeCrisisCount > 0 ? `Crisis (${activeCrisisCount})` : 'Crisis',
                    icon: AlertTriangle,
                  },
                  {
                    id: 'voice',
                    label: voiceConnected ? 'Mic Live' : 'Voice Mic',
                    icon: Mic,
                  },
                ] as const
              ).map((t) => {
                const Icon = t.icon;
                const active = tab === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTab(t.id)}
                    className={`flex items-center justify-center gap-1.5 border-b-2 py-2.5 text-xs font-bold transition-colors cursor-pointer ${
                      active
                        ? 'border-[#D9A441] text-[#18222F] bg-[#FAF7F0]'
                        : 'border-transparent text-[#64748B] hover:text-[#18222F]'
                    }`}
                  >
                    <Icon
                      className={`h-4 w-4 ${
                        t.id === 'crisis' && activeCrisisCount > 0
                          ? 'text-rose-600'
                          : t.id === 'voice' && voiceConnected
                            ? 'text-emerald-600'
                            : ''
                      }`}
                    />
                    <span className="truncate">{t.label}</span>
                  </button>
                );
              })}
            </div>

            {errorMsg && (
              <div className="mx-4 mt-2 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700">
                {errorMsg}
              </div>
            )}

            {/* Tab Content */}
            <div className="flex-1 overflow-y-auto p-4">
              {/* TAB 1: LIVE CHAT */}
              {tab === 'chat' && (
                <div className="flex h-full flex-col">
                  <div className="flex-1 space-y-2.5 overflow-y-auto pr-1">
                    {messages.length === 0 ? (
                      <div className="flex h-full flex-col items-center justify-center text-center text-xs text-[#64748B] py-12">
                        <MessageCircle className="h-8 w-8 mb-2 opacity-40" />
                        এখনো কোনো মেসেজ নেই। বন্ধুদের প্রথম হাই বলো!
                      </div>
                    ) : (
                      messages.map((m) => {
                        const mine = m.senderUid === myUid;
                        return (
                          <div
                            key={m.id}
                            className={`flex flex-col ${mine ? 'items-end' : 'items-start'}`}
                          >
                            <span className="mb-0.5 text-[10px] font-semibold text-[#64748B]">
                              {m.senderName} ({m.senderRoll})
                            </span>
                            <div
                              className={`max-w-[82%] rounded-2xl px-3.5 py-2 text-sm shadow-sm ${
                                mine
                                  ? 'bg-[#18222F] text-[#FAF7F0] rounded-tr-sm'
                                  : 'bg-white border border-[#18222F]/12 text-[#18222F] rounded-tl-sm'
                              }`}
                            >
                              {m.text}
                            </div>
                          </div>
                        );
                      })
                    )}
                    <div ref={chatEndRef} />
                  </div>

                  <form onSubmit={handleSendChat} className="mt-3 flex items-center gap-2 pt-2 border-t border-[#18222F]/10">
                    <input
                      type="text"
                      value={chatText}
                      onChange={(e) => setChatText(e.target.value)}
                      maxLength={400}
                      placeholder="তোমার মেসেজ লিখো..."
                      className="flex-1 rounded-xl border border-[#18222F]/20 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#D9A441]"
                    />
                    <button
                      type="submit"
                      disabled={chatBusy || !chatText.trim()}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#D9A441] text-[#141C24] shadow-sm hover:brightness-105 disabled:opacity-50 cursor-pointer"
                    >
                      <Send className="h-4 w-4" />
                    </button>
                  </form>
                </div>
              )}

              {/* TAB 2: CO-CREATE */}
              {tab === 'collab' && (
                <div className="space-y-4">
                  <form
                    onSubmit={handleCreateCollab}
                    className="rounded-2xl border border-[#18222F]/12 bg-white p-3.5 space-y-2.5 shadow-sm"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[#18222F]">
                        নতুন কিছু একসাথে তৈরি করো
                      </span>
                      <div className="flex gap-1.5">
                        {(Object.keys(CATEGORY_META) as CreationCategory[]).map((cat) => (
                          <button
                            key={cat}
                            type="button"
                            onClick={() => setNewCategory(cat)}
                            className={`rounded-lg px-2 py-1 text-[10px] font-bold cursor-pointer ${
                              newCategory === cat
                                ? 'bg-[#18222F] text-[#F5D280]'
                                : 'bg-[#18222F]/8 text-[#475569]'
                            }`}
                          >
                            {CATEGORY_META[cat].label}
                          </button>
                        ))}
                      </div>
                    </div>
                    <input
                      type="text"
                      value={newTitle}
                      onChange={(e) => setNewTitle(e.target.value)}
                      maxLength={120}
                      placeholder="শিরোনাম (যেমন: জলচক্রের মজার TLM)"
                      className="w-full rounded-xl border border-[#18222F]/15 px-3 py-2 text-xs outline-none focus:border-[#D9A441]"
                    />
                    <textarea
                      value={newBody}
                      onChange={(e) => setNewBody(e.target.value)}
                      maxLength={1200}
                      rows={2}
                      placeholder="মূল আইডিয়া বা লেসন প্ল্যান লিখো—বন্ধুরাও এর সাথে নিজের মত যোগ করতে পারবে!"
                      className="w-full rounded-xl border border-[#18222F]/15 px-3 py-2 text-xs outline-none focus:border-[#D9A441]"
                    />
                    <button
                      type="submit"
                      disabled={collabBusy || !newTitle.trim() || !newBody.trim()}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#D9A441] px-4 py-2 text-xs font-bold text-[#141C24] hover:brightness-105 disabled:opacity-50 cursor-pointer"
                    >
                      <Plus className="h-3.5 w-3.5" /> Publish & Share
                    </button>
                  </form>

                  <div className="space-y-3">
                    {creations.length === 0 ? (
                      <p className="py-8 text-center text-xs text-[#64748B]">
                        এখনো কোনো গ্রুপ ক্রিয়েশন নেই। প্রথম আইডিয়াটা তুমিই শুরু করো!
                      </p>
                    ) : (
                      creations.map((item) => {
                        const meta = CATEGORY_META[item.category] || CATEGORY_META.idea;
                        return (
                          <div
                            key={item.id}
                            className="rounded-2xl border border-[#18222F]/12 bg-white p-4 space-y-2.5 shadow-sm"
                          >
                            <div className="flex items-start justify-between gap-3">
                              <div>
                                <span className={`inline-block rounded-md px-2 py-0.5 text-[10px] font-bold ${meta.badge}`}>
                                  {meta.label}
                                </span>
                                <h4 className="mt-1 text-sm font-bold text-[#18222F]">{item.title}</h4>
                                <p className="text-[11px] text-[#64748B]">
                                  Team: {item.collaborators.join(', ')}
                                </p>
                              </div>
                              <button
                                type="button"
                                onClick={() => void upvoteCollabItem(roomKey, item.id)}
                                className="inline-flex items-center gap-1 rounded-xl border border-rose-200 bg-rose-50 px-2.5 py-1 text-xs font-bold text-rose-700 hover:bg-rose-100 cursor-pointer"
                              >
                                <Heart className="h-3.5 w-3.5 fill-current" />
                                {item.upvotes}
                              </button>
                            </div>
                            <p className="whitespace-pre-wrap rounded-xl bg-[#FAF7F0] p-3 text-xs leading-relaxed text-[#253244]">
                              {item.body}
                            </p>
                            <div className="flex items-center gap-2">
                              <input
                                type="text"
                                value={contribDrafts[item.id] || ''}
                                onChange={(e) =>
                                  setContribDrafts((prev) => ({
                                    ...prev,
                                    [item.id]: e.target.value,
                                  }))
                                }
                                maxLength={300}
                                placeholder="তোমার আইডিয়া বা মন্তব্য যোগ করো..."
                                className="flex-1 rounded-xl border border-[#18222F]/15 px-3 py-1.5 text-xs outline-none focus:border-[#D9A441]"
                              />
                              <button
                                type="button"
                                onClick={() => void handleAddContrib(item.id)}
                                className="rounded-xl bg-[#18222F] px-3 py-1.5 text-xs font-bold text-[#F5D280] hover:brightness-110 cursor-pointer"
                              >
                                Add
                              </button>
                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>
              )}

              {/* TAB 3: GROUP CRISIS */}
              {tab === 'crisis' && (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#18222F] p-4 text-[#FAF7F0]">
                    <div>
                      <h3 className="text-sm font-bold text-[#F5D280]">
                        Sudden Group Situations
                      </h3>
                      <p className="text-xs text-[#FAF7F0]/75">
                        ক্যাম্পাসে হঠাৎ আসা সমস্যা একই সেমিস্টারের সবাই মিলে সমাধান করো!
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleTriggerCrisis}
                      disabled={crisisBusy === 'new'}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-rose-500 px-3.5 py-2 text-xs font-bold text-white hover:bg-rose-600 disabled:opacity-60 cursor-pointer"
                    >
                      <AlertTriangle className="h-3.5 w-3.5" />
                      {crisisBusy === 'new' ? 'Starting...' : 'Trigger Event'}
                    </button>
                  </div>

                  {crises.length === 0 ? (
                    <p className="py-10 text-center text-xs text-[#64748B]">
                      এখন ক্যাম্পাস শান্ত! নতুন গ্রুপ চ্যালেঞ্জ শুরু করতে ওপরের বাটনে ট্যাপ করো।
                    </p>
                  ) : (
                    crises.map((cz) => {
                      const pct = Math.min(100, Math.round((cz.progress / cz.target) * 100));
                      const tpl =
                        CRISIS_TEMPLATES.find((t) => t.title === cz.title) || CRISIS_TEMPLATES[0];
                      const solved = cz.status === 'solved';
                      return (
                        <div
                          key={cz.id}
                          className={`rounded-2xl border p-4 space-y-3 shadow-sm ${
                            solved
                              ? 'border-emerald-300 bg-emerald-50/70'
                              : 'border-rose-300 bg-white'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <span
                                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                                  solved
                                    ? 'bg-emerald-200 text-emerald-900'
                                    : 'bg-rose-100 text-rose-800'
                                }`}
                              >
                                {solved ? <CheckCircle2 className="h-3 w-3" /> : <AlertTriangle className="h-3 w-3" />}
                                {solved ? 'Solved!' : 'Active Crisis'}
                              </span>
                              <h4 className="mt-1 text-sm font-bold text-[#18222F]">{cz.title}</h4>
                            </div>
                            <span className="text-xs font-extrabold text-[#18222F]">
                              {pct}%
                            </span>
                          </div>
                          <p className="text-xs leading-relaxed text-[#334155]">{cz.scenario}</p>
                          <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#18222F]/10">
                            <div
                              style={{ width: `${pct}%` }}
                              className={`h-full transition-all duration-300 ${
                                solved ? 'bg-emerald-500' : 'bg-gradient-to-r from-amber-500 to-rose-500'
                              }`}
                            />
                          </div>
                          <p className="text-[11px] font-medium text-[#475569]">
                            {cz.lastActionText} • {cz.contributionsCount} actions
                          </p>
                          {!solved && (
                            <div className="flex flex-wrap gap-2">
                              {tpl.actions.map((act) => (
                                <button
                                  key={act.label}
                                  type="button"
                                  disabled={crisisBusy === cz.id}
                                  onClick={() => void handleContributeCrisis(cz, act.label, act.points)}
                                  className="rounded-xl bg-[#18222F] px-3 py-1.5 text-xs font-bold text-[#F5D280] hover:brightness-110 disabled:opacity-50 cursor-pointer"
                                >
                                  {act.label}
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    })
                  )}
                </div>
              )}

              {/* TAB 4: VOICE MIC (REAL WEBRTC P2P) */}
              {tab === 'voice' && (
                <div className="space-y-4">
                  <div className="rounded-2xl border border-[#18222F]/12 bg-white p-5 text-center space-y-3 shadow-sm">
                    <div
                      className={`mx-auto flex h-16 w-16 items-center justify-center rounded-full border-4 transition-all ${
                        voiceConnected && !micMuted
                          ? 'border-emerald-400 bg-emerald-50 text-emerald-700'
                          : 'border-[#18222F]/15 bg-[#FAF7F0] text-[#475569]'
                      }`}
                    >
                      {voiceConnected && !micMuted ? (
                        <Mic className="h-7 w-7" />
                      ) : (
                        <MicOff className="h-7 w-7" />
                      )}
                    </div>

                    <div>
                      <h3 className="text-base font-bold text-[#18222F]">
                        Semester {save.currentSemester} Voice Room
                      </h3>
                      <p className="mt-1 text-xs text-[#64748B]">
                        {voiceStatus ||
                          'একই সেমিস্টারের অনলাইন বন্ধুদের সাথে সরাসরি মাইক্রোফোনে কথা বলো।'}
                      </p>
                    </div>

                    {voiceConnected && (
                      <div className="mx-auto w-full max-w-xs space-y-1">
                        <div className="h-2 overflow-hidden rounded-full bg-[#18222F]/10">
                          <div
                            style={{ width: `${micMuted ? 0 : micLevel}%` }}
                            className="h-full bg-emerald-500 transition-all duration-75"
                          />
                        </div>
                        <span className="text-[10px] font-semibold text-[#64748B]">
                          {micMuted ? 'Microphone Muted' : 'Live Microphone Level'}
                        </span>
                      </div>
                    )}

                    <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                      {!voiceConnected ? (
                        <button
                          type="button"
                          onClick={() => void startVoiceChat()}
                          className="inline-flex items-center gap-2 rounded-2xl bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white shadow-md hover:bg-emerald-700 cursor-pointer"
                        >
                          <Mic className="h-4 w-4" /> Turn On Microphone
                        </button>
                      ) : (
                        <>
                          <button
                            type="button"
                            onClick={toggleMicMute}
                            className={`inline-flex items-center gap-2 rounded-2xl px-4 py-2.5 text-xs font-bold shadow-sm cursor-pointer ${
                              micMuted
                                ? 'bg-amber-500 text-[#141C24]'
                                : 'bg-[#18222F] text-[#F5D280]'
                            }`}
                          >
                            {micMuted ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
                            {micMuted ? 'Unmute Mic' : 'Mute Mic'}
                          </button>
                          <button
                            type="button"
                            onClick={stopVoiceChat}
                            className="inline-flex items-center gap-2 rounded-2xl bg-rose-600 px-4 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-rose-700 cursor-pointer"
                          >
                            <PhoneOff className="h-4 w-4" /> Leave Voice
                          </button>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Active Online Peers in Same Semester */}
                  <div className="rounded-2xl border border-[#18222F]/12 bg-white p-4 space-y-2.5">
                    <h4 className="text-xs font-bold text-[#18222F]">
                      Online Peers (Sem {save.currentSemester}) — {peers.length}
                    </h4>
                    {peers.length === 0 ? (
                      <p className="text-xs text-[#64748B]">এখন আর কেউ অনলাইনে নেই।</p>
                    ) : (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {peers.map((p) => (
                          <div
                            key={p.uid}
                            className="flex items-center justify-between rounded-xl border border-[#18222F]/10 bg-[#FAF7F0] px-3 py-2"
                          >
                            <div className="min-w-0">
                              <p className="truncate text-xs font-bold text-[#18222F]">
                                {p.studentName} {p.uid === myUid ? '(You)' : ''}
                              </p>
                              <p className="text-[10px] text-[#64748B]">{p.rollNumber}</p>
                            </div>
                            <span
                              className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                                p.micActive
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : 'bg-slate-200 text-slate-600'
                              }`}
                            >
                              {p.micActive ? <Mic className="h-3 w-3" /> : <MicOff className="h-3 w-3" />}
                              {p.micActive ? 'ON' : 'OFF'}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
