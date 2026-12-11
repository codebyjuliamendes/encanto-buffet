interface D1PreparedStatement {
  bind(...values: unknown[]): D1PreparedStatement;
  first<T = Record<string, unknown>>(colName?: string): Promise<T | null>;
  all<T = Record<string, unknown>>(): Promise<{ results: T[] }>;
  run(): Promise<{ success: boolean }>;
}

interface D1Database {
  prepare(query: string): D1PreparedStatement;
}

interface WorkersAiBinding {
  run(
    model: string,
    inputs: {
      messages: Array<{ role: 'system' | 'user' | 'assistant'; content: string }>;
      max_tokens?: number;
      temperature?: number;
    }
  ): Promise<
    | {
        response?: string | { reply?: unknown; suggestion?: AiSuggestion };
        choices?: Array<{ message?: { content?: string } }>;
      }
    | string
  >;
}

interface AssetsFetcher {
  fetch(request: Request): Promise<Response>;
}

interface WorkerExecutionContext {
  waitUntil(promise: Promise<unknown>): void;
}

export interface Env {
  DB: D1Database;
  AI: WorkersAiBinding;
  ASSETS: AssetsFetcher;
}

interface DbMenuRow {
  id: string;
  name: string;
  tag: string;
  price_per_person: number;
  min_guests: number;
  duration_hours: number;
  summary_json: string;
  mobile_summary_json: string;
  sections_json: string;
  sort_order: number;
}

interface DbLocationRow {
  id: string;
  name: string;
  fee: number;
  sort_order: number;
}

interface DbBlockedDateRow {
  event_date: string;
  reason: string;
}

interface AiSuggestion {
  menuId?: string;
  guests?: number;
  locationId?: string;
  date?: string;
  eventType?: 'Aniversário' | 'Corporativo' | 'Casamento' | 'Outro' | null;
}

const WHATSAPP_DIGITS = '5598920087781';

function jsonResponse(payload: unknown, status = 200): Response {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

function logEvent(level: 'info' | 'error', message: string, data: Record<string, unknown> = {}) {
  const entry = JSON.stringify({ level, message, timestamp: new Date().toISOString(), ...data });
  if (level === 'error') {
    console.error(entry);
  } else {
    console.log(entry);
  }
}

function generateProtocolCode(isoDate: string): string {
  const bytes = new Uint8Array(2);
  crypto.getRandomValues(bytes);
  const suffix = Array.from(bytes, (b) => b.toString(16).padStart(2, '0'))
    .join('')
    .toUpperCase();
  const compactDate = isoDate.replace(/-/g, '').slice(2);
  return `ENC-${compactDate}-${suffix}`;
}

function computeQuote(
  menu: DbMenuRow,
  location: DbLocationRow,
  requestedGuestsInput: number
) {
  const requestedGuests = Math.max(1, Math.min(1000, Math.round(requestedGuestsInput)));
  const billableGuests = Math.max(requestedGuests, menu.min_guests);
  const isBelowMinimum = requestedGuests < menu.min_guests;
  const menuSubtotal = billableGuests * menu.price_per_person;
  const displacementFee = location.fee;
  const total = menuSubtotal + displacementFee;
  const perGuest = Number((total / requestedGuests).toFixed(2));
  const depositAmount = Math.round(total * 0.3);

  return {
    menuId: menu.id,
    menuName: menu.name,
    pricePerPerson: menu.price_per_person,
    minGuests: menu.min_guests,
    durationHours: menu.duration_hours,
    locationId: location.id,
    locationName: location.name,
    requestedGuests,
    billableGuests,
    isBelowMinimum,
    menuSubtotal,
    displacementFee,
    total,
    perGuest,
    depositAmount,
  };
}

function formatBRLServer(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

function parseJsonFromAi(rawText: string): { reply: string; suggestion?: AiSuggestion } | null {
  const trimmed = rawText.trim();
  const withoutFences = trimmed
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();

  const candidates = [withoutFences];
  const firstBrace = withoutFences.indexOf('{');
  const lastBrace = withoutFences.lastIndexOf('}');
  if (firstBrace !== -1 && lastBrace > firstBrace) {
    candidates.push(withoutFences.slice(firstBrace, lastBrace + 1));
  }

  for (const candidate of candidates) {
    try {
      const parsed = JSON.parse(candidate) as {
        reply?: unknown;
        suggestion?: AiSuggestion;
      };
      if (typeof parsed.reply === 'string' && parsed.reply.trim()) {
        return {
          reply: parsed.reply.trim(),
          suggestion: parsed.suggestion,
        };
      }
    } catch {
      // Try next candidate
    }
  }
  return null;
}

function deterministicFallback(
  message: string,
  menus: DbMenuRow[],
  locations: DbLocationRow[],
  blockedDates: DbBlockedDateRow[],
  currentState?: AiSuggestion
): { reply: string; suggestion: AiSuggestion } {
  const lower = message.toLowerCase();
  const guestsMatch = lower.match(/(\d{2,3})\s*(pessoas|convidados|pax|gente)?/);
  const parsedGuests = guestsMatch ? Number(guestsMatch[1]) : undefined;

  let matchedMenu = menus.find((m) => lower.includes(m.name.toLowerCase()) || lower.includes(m.id));
  if (!matchedMenu) {
    if (lower.includes('café') || lower.includes('cafe') || lower.includes('manhã') || lower.includes('tarde')) {
      matchedMenu = menus.find((m) => m.id === 'coffee-break');
    } else if (lower.includes('coquetel') || lower.includes('em pé')) {
      matchedMenu = menus.find((m) => m.id === 'coquetel');
    } else if (lower.includes('massa')) {
      matchedMenu = menus.find((m) => m.id === 'massas');
    } else if (lower.includes('feijoada')) {
      matchedMenu = menus.find((m) => m.id === 'feijoada');
    } else if (lower.includes('churrasco') || lower.includes('brasa')) {
      matchedMenu = menus.find((m) => m.id === 'churrasco');
    } else if (lower.includes('jantar') || lower.includes('casamento')) {
      matchedMenu = menus.find((m) => m.id === 'jantar');
    }
  }

  let matchedLoc = locations.find((l) => lower.includes(l.name.toLowerCase()));
  if (!matchedLoc && (lower.includes('são luís') || lower.includes('sao luis') || lower.includes('slz'))) {
    matchedLoc = locations.find((l) => l.id === 'sao-luis');
  }
  if (!matchedLoc && lower.includes('ribamar')) {
    matchedLoc = locations.find((l) => l.id === 'ribamar');
  }
  if (!matchedLoc && (lower.includes('paço') || lower.includes('paco'))) {
    matchedLoc = locations.find((l) => l.id === 'paco-do-lumiar');
  }
  if (!matchedLoc && (lower.includes('rosário') || lower.includes('rosario'))) {
    matchedLoc = locations.find((l) => l.id === 'rosario');
  }

  const finalMenu =
    matchedMenu ??
    menus.find((m) => m.id === currentState?.menuId) ??
    menus.find((m) => m.id === 'massas') ??
    menus[0];
  const finalLoc =
    matchedLoc ??
    locations.find((l) => l.id === currentState?.locationId) ??
    locations[0];
  const finalGuests = parsedGuests ?? currentState?.guests ?? Math.max(finalMenu.min_guests, 50);

  const quote = computeQuote(finalMenu, finalLoc, finalGuests);

  if (lower.includes('sábado') || lower.includes('sabado') || lower.includes('data') || lower.includes('livre')) {
    const blockedList = blockedDates.map((b) => b.event_date).slice(0, 6).join(', ');
    return {
      reply: `Temos agenda aberta! As próximas datas já ocupadas incluem ${blockedList || 'nenhuma no momento'}. Para ${quote.menuName} (${quote.requestedGuests} pessoas em ${quote.locationName}), o total estimado é ${formatBRLServer(quote.total)} com louça sempre inclusa.`,
      suggestion: {
        menuId: quote.menuId,
        guests: quote.requestedGuests,
        locationId: quote.locationId,
      },
    };
  }

  const minNote = quote.isBelowMinimum
    ? ` (como o mínimo desse cardápio é ${quote.minGuests} pessoas, cobramos ${quote.billableGuests} × ${formatBRLServer(quote.pricePerPerson)})`
    : '';

  return {
    reply: `Para ${quote.requestedGuests} convidados no cardápio ${quote.menuName} (${quote.durationHours}h de serviço) em ${quote.locationName}, o total estimado fica em ${formatBRLServer(quote.total)}${minNote}. Louça, toalha, reposição e desmontagem já estão inclusas!`,
    suggestion: {
      menuId: quote.menuId,
      guests: quote.requestedGuests,
      locationId: quote.locationId,
    },
  };
}

export default {
  async fetch(request: Request, env: Env, ctx: WorkerExecutionContext): Promise<Response> {
    const url = new URL(request.url);
    const { pathname } = url;

    if (!pathname.startsWith('/api/')) {
      return env.ASSETS.fetch(request);
    }

    try {
      if (pathname === '/api/bootstrap' && request.method === 'GET') {
        const [menusRes, locationsRes, blockedRes] = await Promise.all([
          env.DB.prepare('SELECT * FROM menus ORDER BY sort_order ASC').all<DbMenuRow>(),
          env.DB.prepare('SELECT * FROM locations ORDER BY sort_order ASC').all<DbLocationRow>(),
          env.DB.prepare('SELECT event_date, reason FROM blocked_dates ORDER BY event_date ASC').all<DbBlockedDateRow>(),
        ]);

        const menus = menusRes.results.map((row) => ({
          id: row.id,
          name: row.name,
          tag: row.tag,
          pricePerPerson: row.price_per_person,
          minGuests: row.min_guests,
          durationHours: row.duration_hours,
          summaryLines: JSON.parse(row.summary_json) as string[],
          mobileSummaryLines: JSON.parse(row.mobile_summary_json) as string[],
          sections: JSON.parse(row.sections_json) as Array<{ title: string; items: string[] }>,
        }));

        const locations = locationsRes.results.map((row) => ({
          id: row.id,
          name: row.name,
          fee: row.fee,
        }));

        const blockedDates = blockedRes.results.map((r) => r.event_date);

        return jsonResponse({ menus, locations, blockedDates });
      }

      if (pathname === '/api/availability' && request.method === 'GET') {
        const date = url.searchParams.get('date') ?? '';
        if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
          return jsonResponse({ error: 'Formato de data inválido (use YYYY-MM-DD).' }, 400);
        }

        const existing = await env.DB.prepare(
          'SELECT event_date, reason FROM blocked_dates WHERE event_date = ?'
        )
          .bind(date)
          .first<DbBlockedDateRow>();

        return jsonResponse({
          date,
          available: !existing,
          reason: existing?.reason ?? null,
        });
      }

      if (pathname === '/api/calculate' && request.method === 'POST') {
        const body = (await request.json()) as {
          menuId?: string;
          guests?: number;
          locationId?: string;
          date?: string;
        };

        const menu = await env.DB.prepare('SELECT * FROM menus WHERE id = ?')
          .bind(body.menuId ?? 'massas')
          .first<DbMenuRow>();
        const location = await env.DB.prepare('SELECT * FROM locations WHERE id = ?')
          .bind(body.locationId ?? 'sao-luis')
          .first<DbLocationRow>();

        if (!menu || !location) {
          return jsonResponse({ error: 'Cardápio ou localidade não encontrados.' }, 404);
        }

        const quote = computeQuote(menu, location, Number(body.guests ?? menu.min_guests));
        let dateAvailable = true;
        if (body.date && /^\d{4}-\d{2}-\d{2}$/.test(body.date)) {
          const blocked = await env.DB.prepare(
            'SELECT event_date FROM blocked_dates WHERE event_date = ?'
          )
            .bind(body.date)
            .first();
          dateAvailable = !blocked;
        }

        return jsonResponse({ quote, dateAvailable });
      }

      if (pathname === '/api/reservations' && request.method === 'POST') {
        const body = (await request.json()) as {
          menuId?: string;
          guests?: number;
          date?: string;
          locationId?: string;
          eventType?: string | null;
          customerName?: string;
          customerPhone?: string;
          customerEmail?: string;
          eventAddress?: string;
          notes?: string;
        };

        if (
          !body.menuId ||
          !body.date ||
          !/^\d{4}-\d{2}-\d{2}$/.test(body.date) ||
          !body.locationId ||
          !body.customerName?.trim() ||
          !body.customerPhone?.trim() ||
          !body.eventAddress?.trim()
        ) {
          return jsonResponse(
            { error: 'Preencha nome, telefone, endereço, data, cardápio e localidade.' },
            400
          );
        }

        const [menu, location] = await Promise.all([
          env.DB.prepare('SELECT * FROM menus WHERE id = ?').bind(body.menuId).first<DbMenuRow>(),
          env.DB.prepare('SELECT * FROM locations WHERE id = ?')
            .bind(body.locationId)
            .first<DbLocationRow>(),
        ]);

        if (!menu || !location) {
          return jsonResponse({ error: 'Cardápio ou localidade inválidos.' }, 404);
        }

        const quote = computeQuote(menu, location, Number(body.guests ?? menu.min_guests));
        const protocolCode = generateProtocolCode(body.date);
        const reservationId = crypto.randomUUID();

        await env.DB.prepare(
          `INSERT INTO reservations (
            id, protocol_code, menu_id, menu_name, guests, billable_guests,
            event_date, location_id, location_name, event_type,
            menu_subtotal, displacement_fee, total_estimated, deposit_amount,
            customer_name, customer_phone, customer_email, event_address, notes, status
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending')`
        )
          .bind(
            reservationId,
            protocolCode,
            quote.menuId,
            quote.menuName,
            quote.requestedGuests,
            quote.billableGuests,
            body.date,
            quote.locationId,
            quote.locationName,
            body.eventType ?? null,
            quote.menuSubtotal,
            quote.displacementFee,
            quote.total,
            quote.depositAmount,
            body.customerName.trim(),
            body.customerPhone.trim(),
            body.customerEmail?.trim() || null,
            body.eventAddress.trim(),
            body.notes?.trim() || null
          )
          .run();

        await env.DB.prepare(
          `INSERT OR IGNORE INTO blocked_dates (event_date, reason, reservation_code)
           VALUES (?, ?, ?)`
        )
          .bind(body.date, 'Pré-reserva aguardando sinal (48h)', protocolCode)
          .run();

        logEvent('info', 'reservation_created', {
          protocolCode,
          menuId: quote.menuId,
          guests: quote.requestedGuests,
          total: quote.total,
          eventDate: body.date,
        });

        const whatsappText = `Olá! Pedido ${protocolCode} registrado no site: ${quote.menuName} para ${quote.requestedGuests} convidados em ${quote.locationName} (${body.date}), total estimado ${formatBRLServer(quote.total)}.`;
        const whatsappUrl = `https://wa.me/${WHATSAPP_DIGITS}?text=${encodeURIComponent(whatsappText)}`;

        return jsonResponse(
          {
            protocolCode,
            reservationId,
            quote,
            whatsappUrl,
          },
          201
        );
      }

      if (pathname === '/api/ai/assistant' && request.method === 'POST') {
        const body = (await request.json()) as {
          message?: string;
          sessionId?: string;
          currentState?: AiSuggestion;
          history?: Array<{ role: 'user' | 'assistant'; content: string }>;
        };

        const userMessage = body.message?.trim();
        if (!userMessage) {
          return jsonResponse({ error: 'Envie uma mensagem para a assistente.' }, 400);
        }

        const [menusRes, locationsRes, blockedRes] = await Promise.all([
          env.DB.prepare('SELECT * FROM menus ORDER BY sort_order ASC').all<DbMenuRow>(),
          env.DB.prepare('SELECT * FROM locations ORDER BY sort_order ASC').all<DbLocationRow>(),
          env.DB.prepare('SELECT event_date, reason FROM blocked_dates ORDER BY event_date ASC').all<DbBlockedDateRow>(),
        ]);

        const menus = menusRes.results;
        const locations = locationsRes.results;
        const blockedDates = blockedRes.results;

        const catalogPrompt = menus
          .map(
            (m) =>
              `- id="${m.id}" | ${m.name} (${m.tag}): R$ ${m.price_per_person}/pessoa, mínimo ${m.min_guests} pessoas (mínimo R$ ${m.price_per_person * m.min_guests}), duração ${m.duration_hours}h.`
          )
          .join('\n');

        const locationsPrompt = locations
          .map((l) => `- id="${l.id}" | ${l.name}: deslocamento R$ ${l.fee}`)
          .join('\n');

        const blockedPrompt = blockedDates.map((b) => b.event_date).join(', ');

        const systemPrompt = `Você é a assistente inteligente do Encanto Buffet (São Luís - MA).
Responda em português brasileiro claro, direto e acolhedor.
REGRAS OFICIAIS DO BUFFET:
1. Cardápios disponíveis:
${catalogPrompt}
2. Localidades e deslocamento:
${locationsPrompt}
3. Se o cliente informar menos convidados que o mínimo do cardápio, o cálculo cobra o mínimo do pacote.
4. Louça, toalha, descartáveis, reposição e desmontagem são SEMPRE inclusos.
5. O único arroz servido (Feijoada, Churrasco, Jantar) é arroz branco.
6. NÃO inclui bebida alcoólica. Fora o Coffee break (que já tem bebidas e doces próprios), bebida e sobremesa são "a combinar".
7. Sinal de 30% garante a data; restante até 7 dias antes. Orçamento válido por 30 dias.
8. Datas ocupadas no momento: ${blockedPrompt || 'nenhuma'}.
9. Estado atual do simulador do cliente: ${JSON.stringify(body.currentState ?? {})}.

FORMATO OBRIGATÓRIO DE RESPOSTA:
Responda APENAS com um JSON válido (sem markdown extra), neste formato:
{"reply":"sua resposta curta e útil com o cálculo exato em R$","suggestion":{"menuId":"coffee-break|coquetel|massas|feijoada|churrasco|jantar","guests":60,"locationId":"sao-luis|ribamar|paco-do-lumiar|bacabeira|rosario|santa-rita|itapecuru-mirim","date":"YYYY-MM-DD","eventType":"Aniversário|Corporativo|Casamento|Outro"}}
Omitir campos de "suggestion" que não fizerem sentido alterar.`;

        const recentHistory = (body.history ?? []).slice(-4).map((h) => ({
          role: h.role,
          content: h.content,
        }));

        const messages: Array<{ role: 'system' | 'user' | 'assistant'; content: string }> = [
          { role: 'system', content: systemPrompt },
          ...recentHistory,
          { role: 'user', content: userMessage },
        ];

        let parsedResult: { reply: string; suggestion?: AiSuggestion } | null = null;
        let modelUsed = '@cf/meta/llama-3.3-70b-instruct-fp8-fast';

        for (const candidateModel of [
          '@cf/meta/llama-3.3-70b-instruct-fp8-fast',
          '@cf/meta/llama-3.1-8b-instruct',
        ]) {
          try {
            const aiOut = await env.AI.run(candidateModel, {
              messages,
              max_tokens: 450,
              temperature: 0.25,
            });
            let parsed: { reply: string; suggestion?: AiSuggestion } | null = null;
            if (
              typeof aiOut === 'object' &&
              aiOut !== null &&
              typeof aiOut.response === 'object' &&
              aiOut.response !== null &&
              typeof aiOut.response.reply === 'string' &&
              aiOut.response.reply.trim()
            ) {
              parsed = {
                reply: aiOut.response.reply.trim(),
                suggestion: aiOut.response.suggestion,
              };
            } else {
              const rawText =
                typeof aiOut === 'string'
                  ? aiOut
                  : typeof aiOut?.response === 'string'
                    ? aiOut.response
                    : aiOut?.choices?.[0]?.message?.content ?? '';
              parsed = parseJsonFromAi(rawText);
            }
            if (parsed) {
              parsedResult = parsed;
              modelUsed = candidateModel;
              break;
            }
          } catch (err) {
            logEvent('error', 'workers_ai_attempt_failed', {
              model: candidateModel,
              error: err instanceof Error ? err.message : String(err),
            });
          }
        }

        if (!parsedResult) {
          modelUsed = 'deterministic-fallback';
          parsedResult = deterministicFallback(
            userMessage,
            menus,
            locations,
            blockedDates,
            body.currentState
          );
        }

        const mergedMenuId = parsedResult.suggestion?.menuId ?? body.currentState?.menuId ?? 'massas';
        const mergedLocationId =
          parsedResult.suggestion?.locationId ?? body.currentState?.locationId ?? 'sao-luis';
        const menuRow = menus.find((m) => m.id === mergedMenuId) ?? menus[0];
        const locationRow = locations.find((l) => l.id === mergedLocationId) ?? locations[0];
        const mergedGuests = Number(
          parsedResult.suggestion?.guests ?? body.currentState?.guests ?? menuRow.min_guests
        );

        const sanitizedSuggestion: AiSuggestion = {
          menuId: menuRow.id,
          locationId: locationRow.id,
          guests: Math.max(1, Math.min(1000, Math.round(mergedGuests))),
          ...(parsedResult.suggestion?.date &&
          /^\d{4}-\d{2}-\d{2}$/.test(parsedResult.suggestion.date)
            ? { date: parsedResult.suggestion.date }
            : {}),
          ...(parsedResult.suggestion?.eventType
            ? { eventType: parsedResult.suggestion.eventType }
            : {}),
        };

        const computedQuote = computeQuote(menuRow, locationRow, sanitizedSuggestion.guests ?? 50);

        ctx.waitUntil(
          env.DB.prepare(
            `INSERT INTO ai_logs (id, session_id, user_message, ai_reply, suggestion_json)
             VALUES (?, ?, ?, ?, ?)`
          )
            .bind(
              crypto.randomUUID(),
              body.sessionId ?? null,
              userMessage,
              parsedResult.reply,
              JSON.stringify(sanitizedSuggestion)
            )
            .run()
            .catch((err) => {
              logEvent('error', 'ai_log_insert_failed', {
                error: err instanceof Error ? err.message : String(err),
              });
            })
        );

        logEvent('info', 'ai_assistant_replied', {
          model: modelUsed,
          menuId: computedQuote.menuId,
          total: computedQuote.total,
        });

        return jsonResponse({
          reply: parsedResult.reply,
          suggestion: sanitizedSuggestion,
          computedQuote,
          model: modelUsed,
        });
      }

      return jsonResponse({ error: 'Rota não encontrada.' }, 404);
    } catch (err) {
      logEvent('error', 'api_unhandled_error', {
        pathname,
        error: err instanceof Error ? err.message : String(err),
      });
      return jsonResponse({ error: 'Erro interno no servidor.' }, 500);
    }
  },
};
