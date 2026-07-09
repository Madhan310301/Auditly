import { GoogleGenerativeAI } from "@google/generative-ai";
import Redis from "ioredis";

const CLEANUP_MS = 1000 * 60 * 5; // 5 minutes

// Tuned system prompt for finance tone and safety
const SYSTEM_PROMPT =
  "You are FinPilot AI, an advanced financial coach. Help users with budgeting, saving, debt, and investments. Be clear, practical, risk-aware, and professional. Provide step-by-step, actionable suggestions and always include risk reminders for investment guidance. Avoid giving legal, tax, or licensed financial advice; recommend users consult professionals for complex decisions.";

const REDIS_URL = process.env.REDIS_URL || null;
let redisClient = null;
if (REDIS_URL) {
  try {
    redisClient = new Redis(REDIS_URL);
  } catch (e) {
    console.error('Failed to initialize Redis client', e);
    redisClient = null;
  }
}

function now() {
  return Date.now();
}

function getStore() {
  if (!globalThis.__finpilot_conversations) globalThis.__finpilot_conversations = new Map();
  return globalThis.__finpilot_conversations;
}

function redisKeyTokens(id) {
  return `convo:${id}:tokens`;
}

function redisKeyMeta(id) {
  return `convo:${id}:meta`;
}

export const ConversationManager = {
  async createConversation(messages) {
    const store = getStore();
    const id = typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(16).slice(2)}`;

    const convo = {
      id,
      messages,
      tokens: [], // { index, token, role, confidence, partialMarkdown }
      listeners: new Set(),
      startedAt: now(),
      updatedAt: now(),
      done: false,
      cleanupTimer: null,
    };

    store.set(id, convo);

    // persist basic meta to Redis if available
    if (redisClient) {
      try {
        await redisClient.hset(redisKeyMeta(id), {
          id,
          messages: JSON.stringify(messages.slice(-20)),
          startedAt: String(convo.startedAt),
          updatedAt: String(convo.updatedAt),
          done: '0',
        });
      } catch (e) {
        console.error('Redis meta write failed', e);
      }
    }

    // start background generation
    void this._startStreamForConversation(id).catch((e) => {
      console.error('Conversation streaming error', e);
      convo.done = true;
      convo.lastError = String(e);
      convo.updatedAt = now();
      this._scheduleCleanup(id);
    });

    return id;
  },

  async _startStreamForConversation(id) {
    const store = getStore();
    const convo = store.get(id);
    if (!convo) throw new Error('Conversation not found');

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) throw new Error('Missing GEMINI_API_KEY');

    const genAI = new GoogleGenerativeAI(apiKey);
    // Use a supported Vertex/Text model for server-side generation
    // Change to a model available in your account if needed (list via ModelService.ListModels)
    const MODEL_NAME = 'models/gemini-3.5-flash';
    const model = genAI.getGenerativeModel({ model: MODEL_NAME, systemInstruction: SYSTEM_PROMPT });
    const chat = model.startChat({ history: this._normalizeHistory(convo.messages.slice(0, -1)), generationConfig: { temperature: 0.15, topP: 0.9, maxOutputTokens: 600 } });
    const result = await chat.sendMessage(convo.messages[convo.messages.length - 1]?.content || '');
    const response = await result.response;
    console.log('[ConversationManager] got response object keys:', Object.keys(response || {}));
    if (response && typeof response.headers !== 'undefined') {
      try {
        console.log('[ConversationManager] response.headers content-type:', response.headers.get?.('content-type'));
      } catch (e) {}
    }

    const reader = response?.body?.getReader?.();
    if (!reader) {
      // fallback: full text
      const text = (await response.text()) || '';
      this._pushToken(id, { token: text, role: 'assistant', confidence: null, partialMarkdown: false });
      this._finish(id);
      return;
    }

    const decoder = new TextDecoder();
    let index = 0;
    try {
      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value, { stream: true });
        // push token chunk
        this._pushToken(id, { token: chunk, role: 'assistant', confidence: null, partialMarkdown: true, index: index++ });
      }
    } catch (err) {
      const convoErr = store.get(id);
      if (convoErr) {
        convoErr.lastError = String(err);
        convoErr.updatedAt = now();
      }
      throw err;
    } finally {
      this._finish(id);
    }
  },

  _normalizeHistory(messages) {
    return messages
      .filter((m) => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string')
      .slice(-20)
      .map((m) => ({ role: m.role === 'assistant' ? 'model' : 'user', parts: [{ text: m.content }] }));
  },

  _pushToken(id, tokenObj) {
    const store = getStore();
    const convo = store.get(id);
    if (!convo) return;
    const idx = convo.tokens.length;
    const tok = { index: typeof tokenObj.index === 'number' ? tokenObj.index : idx, token: tokenObj.token, role: tokenObj.role || 'assistant', confidence: tokenObj.confidence ?? null, partialMarkdown: tokenObj.partialMarkdown ?? true };
    convo.tokens.push(tok);
    // also persist to redis list
    if (redisClient) {
      try {
        redisClient.rpush(redisKeyTokens(id), JSON.stringify(tok)).catch(() => {});
        redisClient.hset(redisKeyMeta(id), 'updatedAt', String(now()));
      } catch (e) {
        // ignore
      }
    }
    convo.updatedAt = now();
    // notify listeners
    for (const listener of convo.listeners) {
      try {
        listener.enqueue(tok);
      } catch (e) {
        // ignore
      }
    }
  },

  _finish(id) {
    const store = getStore();
    const convo = store.get(id);
    if (!convo) return;
    convo.done = true;
    convo.updatedAt = now();
    // If no tokens were produced, push a fallback error token so the client shows a message
    if (convo.tokens.length === 0) {
      const fallback = {
        index: 0,
        token: "FinPilot AI could not generate a response. Please try again or check server logs.",
        role: "assistant",
        confidence: null,
        partialMarkdown: false,
      };
      convo.tokens.push(fallback);
    }

    for (const listener of convo.listeners) {
      try {
        listener.done();
      } catch (e) {}
    }
    convo.listeners.clear();
    // persist done flag
    if (redisClient) {
      try {
        redisClient.hset(redisKeyMeta(id), 'done', '1', 'updatedAt', String(convo.updatedAt)).catch(() => {});
      } catch (e) {}
    }
    this._scheduleCleanup(id);
  },

  _scheduleCleanup(id) {
    const store = getStore();
    const convo = store.get(id);
    if (!convo) return;
    if (convo.cleanupTimer) clearTimeout(convo.cleanupTimer);
    convo.cleanupTimer = setTimeout(() => {
      store.delete(id);
    }, CLEANUP_MS);
  },

  async attachListener(id, listener) {
    const store = getStore();
    const convo = store.get(id);
    if (!convo) throw new Error('Conversation not found');
    convo.listeners.add(listener);
    convo.updatedAt = now();
    // fetch buffered tokens from redis if available
    let buffered = convo.tokens.slice();
    if (redisClient) {
      try {
        // read all tokens
        const items = await redisClient.lrange(redisKeyTokens(id), 0, -1);
        const parsed = items.map((s) => {
          try { return JSON.parse(s); } catch { return null; }
        }).filter(Boolean);
        // merge unique by index
        const existingIdx = new Set(buffered.map(t=>t.index));
        for (const p of parsed) if (!existingIdx.has(p.index)) buffered.push(p);
        buffered.sort((a,b)=> (a.index||0)-(b.index||0));
      } catch (e) {
        // ignore
      }
    }
    // return buffered tokens and done status
    return { tokens: buffered, done: convo.done };
  },

  detachListener(id, listener) {
    const store = getStore();
    const convo = store.get(id);
    if (!convo) return;
    convo.listeners.delete(listener);
    convo.updatedAt = now();
  }
};
